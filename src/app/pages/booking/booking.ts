import { Component, inject } from '@angular/core';
import { map, Observable } from 'rxjs';

import { IapiResponseModel, IProperty, ISite } from '../../model/master';
import { MasterService } from '../../service/master';
import { AsyncPipe } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [AsyncPipe, FormsModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking {
  sites$: Observable<ISite[]> = new Observable<ISite[]>();

  masterServ = inject(MasterService);
  siteId: number = 0;
  propertyList: IProperty[] = [];
  bookingList: any[] = [];

  bookingForm: FormGroup = new FormGroup({});
  currentPropertyId: number = 0;

  constructor() {
    this.intializeForm();
    this.sites$ = this.masterServ.getAllSites().pipe(
      map((res: IapiResponseModel) => {
        return res.data;
      }),
    );
  }

  intializeForm() {
    this.bookingForm = new FormGroup({
      bookingId: new FormControl(0),
      propertyId: new FormControl(this.currentPropertyId),
      totalAmount: new FormControl(0),
      bookingdate: new FormControl(''),
      bookingRate: new FormControl(0),
      custId: new FormControl(0),
      name: new FormControl(''),
      mobile: new FormControl(''),
      email: new FormControl(''),
      address: new FormControl(''),
    });
  }

  checkifPropertyAvailable(propertyId: number) {
    const records = this.bookingList.find((m) => m.propertyId == propertyId);
    if (records != undefined) {
      return records;
    } else {
      return null;
    }
  }

  OpenModal(data: IProperty) {
    this.currentPropertyId = data.propertyId;
    this.intializeForm();
    const modal = document.getElementById('modal');

    if (modal) {
      modal.style.display = 'block';
    }
  }

  closeModal() {
    const modal = document.getElementById('modal');

    if (modal) {
      modal.style.display = 'none';
    }
  }

  getProperties(event: Event) {
    this.getBookingBysiteId();
    this.masterServ.GetAllPropertyBySiteId(this.siteId).subscribe((res: IapiResponseModel) => {
      this.propertyList = res.data;
    });
  }

  doBooking() {
    this.masterServ.OnsaveBooking(this.bookingForm.value).subscribe((res: IapiResponseModel) => {
      if (res.result) {
        alert(' property type added successfully ');

        this.getBookingBysiteId();
      } else {
        alert(res.message);
      }
    });
  }

  getBookingBysiteId() {
    this.masterServ.GetAllPropertyBySiteId(this.siteId).subscribe((res: IapiResponseModel) => {
      this.bookingList = res.data;
    });
  }
}
