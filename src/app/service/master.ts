import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { IapiResponseModel, IPropertyType, ISite } from '../model/master';
import { Observable } from 'rxjs';
import { Site } from '../pages/site/site';

@Injectable({
  providedIn: 'root',
})
export class MasterService {
  constructor(private http: HttpClient) {}

  getAllPropertyType(): Observable<IapiResponseModel> {
    // this function will give observable type of data in IapiResponseModel interface type
    return this.http.get<IapiResponseModel>(environment.API_URL + 'GetAllPropertyType'); // after return also you should mention what type data you are returning

    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }

  savePropertyType(obj: IPropertyType): Observable<IapiResponseModel> {
    // we are passing obj of type IPropertyType
    const newObj = [obj]; // api is accepting array
    return this.http.post<IapiResponseModel>(environment.API_URL + 'AddPropertyType', newObj);
    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }

  updatePropertyType(obj: IPropertyType): Observable<IapiResponseModel> {
    return this.http.put<IapiResponseModel>(environment.API_URL + 'UpdatePropertyType', obj);
    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }

  // DeletePropertyTypeById
  deletePropertyType(id: number): Observable<IapiResponseModel> {
    return this.http.delete<IapiResponseModel>(
      environment.API_URL + 'DeletePropertyTypeById?id=' + id,
    );
    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }

  saveSite(obj: ISite): Observable<IapiResponseModel> {
    return this.http.post<IapiResponseModel>(environment.API_URL + 'AddSites', obj);
  }

  getAllSites(): Observable<any> {
    return this.http.get(environment.API_URL + 'GetAllSites');
  }

  updateSite(obj: ISite): Observable<IapiResponseModel> {
    return this.http.put<IapiResponseModel>(environment.API_URL + 'UpdateSites', obj);
    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }

  // DeletePropertyTypeById
  deleteSite(id: number): Observable<IapiResponseModel> {
    return this.http.delete<IapiResponseModel>(environment.API_URL + 'DeleteSitesById?id=' + id);
    //  this.http.get(`${environment.API_URL}/GetAllPropertyType`);
  }


   saveProperty(obj: ISite): Observable<IapiResponseModel> {
    return this.http.post<IapiResponseModel>(environment.API_URL + 'AddPropertyMasters', obj);
  }

   getAllPropertyMasters(): Observable<IapiResponseModel> {
    return this.http.get<IapiResponseModel>(environment.API_URL + 'GetAllPropertyMasters');
  }

  GetAllPropertyBySiteId(siteId:number): Observable<IapiResponseModel> {
    return this.http.get<IapiResponseModel>(environment.API_URL + 'GetAllPropertyBySiteId' + siteId);
  }


   OnsaveBooking(obj: ISite): Observable<IapiResponseModel> {
    return this.http.post<IapiResponseModel>(environment.API_URL + 'AddPropertyBooking', obj);
  }


  GetAllPropertyBookingbySiteId(siteId:number): Observable<IapiResponseModel> {
    return this.http.get<IapiResponseModel>(environment.API_URL + 'GetAllPropertyBookingBySiteId' + siteId);
  }

}
