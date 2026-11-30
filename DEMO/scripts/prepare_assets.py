import gzip
import json
import sqlite3
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
PUBLIC = Path(__file__).resolve().parents[1] / "public"
TILE_INDEX = Path(__file__).resolve().parents[1] / "src" / "demo" / "tileIndex.json"

DATASETS = [
    ("Araucania2.mbtiles", "araucania", "Araucania.json"),
    ("Aysen2.mbtiles", "aysen", "Aysen.json"),
    ("Biobio3.mbtiles", "biobio", "Biobio.json"),
    ("Coquimbo2.mbtiles", "coquimbo", "Coquimbo.json"),
    ("Loslagos2.mbtiles", "loslagos", "Loslagos.json"),
    ("Losrios2.mbtiles", "losrios", "Losrios.json"),
    ("Maule2.mbtiles", "maule", "Maule.json"),
    ("Metropolitana2.mbtiles", "metropolitana", "Metropolitana.json"),
    ("Ñuble2.mbtiles", "nuble", "Ñuble.json"),
    ("Ohiggins2.mbtiles", "ohiggins", "Ohiggins.json"),
    ("Valparaiso2.mbtiles", "valparaiso", "Valparaiso.json"),
]


def extract_tiles(filename: str, slug: str, index: dict) -> int:
    source = ROOT / "data" / filename
    if not source.is_file():
        raise FileNotFoundError(f"Falta el archivo de tiles: {source}")

    destination = PUBLIC / "tiles" / slug
    count = 0
    existing: dict[int, dict[int, list[int]]] = {}

    with sqlite3.connect(source) as database:
        rows = database.execute(
            "SELECT zoom_level, tile_column, tile_row, tile_data FROM tiles"
        )
        for zoom, column, tms_row, tile_data in rows:
            xyz_row = (1 << zoom) - 1 - tms_row
            tile_path = destination / str(zoom) / str(column) / f"{xyz_row}.pbf"
            tile_path.parent.mkdir(parents=True, exist_ok=True)

            if tile_data[:2] == b"\x1f\x8b":
                tile_data = gzip.decompress(tile_data)

            tile_path.write_bytes(tile_data)
            existing.setdefault(zoom, {}).setdefault(column, []).append(xyz_row)
            count += 1

    index[slug] = {
        str(zoom): {str(column): compress_rows(rows) for column, rows in columns.items()}
        for zoom, columns in existing.items()
    }
    return count


def compress_rows(rows: list[int]) -> list[list[int]]:
    """Agrupa filas consecutivas en rangos [inicio, fin] para un índice compacto."""
    ranges: list[list[int]] = []
    for row in sorted(rows):
        if ranges and ranges[-1][1] == row - 1:
            ranges[-1][1] = row
        else:
            ranges.append([row, row])
    return ranges


def prepare_marker_data(filename: str) -> tuple[int, int]:
    source = ROOT / "frontend" / "front-web" / "public" / filename
    if not source.is_file():
        raise FileNotFoundError(f"Falta el archivo de marcadores: {source}")

    rows = json.loads(source.read_text(encoding="utf-8"))
    species: list[str] = []
    species_index: dict[str, int] = {}
    points: list[list] = []

    for row in rows:
        try:
            lat = float(row["yCoords"])
            lng = float(row["xCoords"])
        except (KeyError, TypeError, ValueError):
            continue
        if lat != lat or lng != lng:
            continue

        name = row.get("Especie1") or "Sin información"
        index = species_index.get(name)
        if index is None:
            index = len(species)
            species_index[name] = index
            species.append(name)

        points.append([round(lat, 6), round(lng, 6), index])

    destination = PUBLIC / "markers" / filename
    destination.parent.mkdir(parents=True, exist_ok=True)
    payload = {"species": species, "points": points}
    destination.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    return len(points), len(species)


def main() -> None:
    total = 0
    tile_index: dict = {}
    for filename, slug, marker_file in DATASETS:
        count = extract_tiles(filename, slug, tile_index)
        marker_count, species_count = prepare_marker_data(marker_file)
        total += count
        print(f"{filename}: {count} tiles, {marker_count} marcadores ({species_count} especies)")

    # Índice de tiles existentes: evita pedir (y recibir 404 de) tiles vacíos.
    TILE_INDEX.write_text(
        json.dumps(tile_index, separators=(",", ":")), encoding="utf-8"
    )

    print(f"Preparación lista: {total} tiles vectoriales.")


if __name__ == "__main__":
    main()
