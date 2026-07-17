import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MasterService } from '../../service/master';
import { IapiResponseModel, IPropertyType } from '../../model/master';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-property-type',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './property-type.html',
  styleUrl: './property-type.scss',
})
export class PropertyType implements OnInit {
  propertyTypeForm: FormGroup = new FormGroup({});

  gridData: IPropertyType[] = [];
  masterServce = inject(MasterService);

  constructor(private http: HttpClient) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.getGridData();
  }

  getGridData() {
    this.masterServce.getAllPropertyType().subscribe((res: IapiResponseModel) => {
      this.gridData = res.data;
    });
  }

  // private getAllPropertyTypes(): void {
  //   this.http
  //     .get<{
  //       message: string;
  //       result: boolean;
  //       data: any[];
  //     }>('/api/PropertyBookingController/GetAllPropertyType')
  //     .subscribe({
  //       next: (response: any) => {
  //         this.gridData = response.data;
  //         console.log('API Response:', response);
  //       },
  //       error: (err: any) => {
  //         console.error(err);
  //       },
  //     });
  // }

  initializeForm(item?: IPropertyType) {
    //good way for form
    this.propertyTypeForm = new FormGroup({
      propertTypeId: new FormControl<number>(item ?item. propertyTypeId:0),                                               //this is p.k we dont displaay or bind it anwhwere 
      propertyType: new FormControl<string>(item ?item.propertyType:'', [
        Validators.required,
        Validators.minLength(5),
      ]),
      // password: new FormControl(''),
    });
  }

  // properties = [
  //   // your data comes from service/API
  //   { propertyNumber: '101', facing: 'North', totalArea: '1500 sqft', rate: 5000, siteId: 1 },
  // ];

  onSubmit() {
    this.masterServce
      .savePropertyType(this.propertyTypeForm.value)
      .subscribe((res: IapiResponseModel) => {
        if (res.result) {
          alert(' property type added successfully ');
          this.getGridData();
          // this.getAllPropertyTypes();
        } else {
          alert(res.message);
        }
      });
  }

  onUpdate() {
    this.masterServce
      .updatePropertyType(this.propertyTypeForm.value)
      .subscribe((res: IapiResponseModel) => {
        if (res.result) {
          alert('Record Updated ');
          this.getGridData();
        } else {
          alert(res.message);
        }
      });
  }

  onEdit(item: IPropertyType) {
    this.initializeForm(item);
  }

  onDelete(id: number) {
    const isDelete = confirm('Are you sure u want to delete ');
    if (isDelete) {
      this.masterServce.deletePropertyType(id).subscribe((res: IapiResponseModel) => {
        if (res.result) {
          alert('Record Deleted ');
          this.getGridData();
        } else {
          alert(res.message);
        }
      });
    }
  }
}
