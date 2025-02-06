import axios from 'axios';

class STACAPI {
  constructor() {
    this.baseURL = 'https://earth-search.aws.element84.com';
    this.axios = axios.create({
      baseURL: this.baseURL,
      cache: 'no-cache',
    });
  }

  async getFeatures(params) {
    const request = {
      method: "POST",
      url: "/v1/search",
      data: {
        query: { "eo:cloud_cover": { "lte": 10 } },
        bbox: params.bounds,
        collections: ["sentinel-2-l2a"],
        datetime: params.start_date + "/" + params.end_date,
        limit: params.limit,
        sortby: "properties.datetime"
      }
    };

    const response = await this.axios(request);
    return response;
  }

  async getLastFeature(params) {
    const request = {
      method: "POST",
      url: "/v1/search",
      data: {
        query: { "eo:cloud_cover": { "lte": 10 } },
        bbox: params.bounds,
        collections: ["sentinel-2-l2a"],
        datetime: params.start_date + "/" + params.end_date,
        limit: 1,
        sortby: "-properties.datetime"
      }
    };

    const response = await this.axios(request);
    return response;
  }
}

export default STACAPI;