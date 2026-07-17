export interface IPropertyType {
  propertyTypeId: number;
  propertyType: string;
}

export interface IapiResponseModel {
  result: boolean;
  message: string;
  data: any;
}

export interface IProperty {
  propertyId: number;
  propertyNo: number;
  facing: string;
  totalArea: string;
  rate: number;
  siteId: number;
}

export class ISite {
  siteId: number;
  siteTitle: string;
  propertyTypeId: string; // or string if it's a GUID
  location: string;
  city: string;
  state: string;
  pincode: string;
  totalProperties: string; // better as number than string
  createdDate: Date; // or Date if you parse it
  lastUpdatedDate: Date; // or Date

  constructor() {
    ((this.siteId = 0),
      (this.siteTitle = ''),
      (this.propertyTypeId = ''),
      (this.location = ''),
      (this.city = ''),
      (this.state = ''),
      (this.pincode = ''),
      (this.totalProperties = ''),
      (this.createdDate = new Date()));
    this.lastUpdatedDate = new Date();
  }
}
