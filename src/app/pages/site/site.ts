import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IapiResponseModel, IProperty, IPropertyType, ISite } from '../../model/master';
import { map, Observable } from 'rxjs';
import { MasterService } from '../../service/master';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-site',
  imports: [FormsModule, AsyncPipe, CommonModule, ReactiveFormsModule],
  templateUrl: './site.html',
  styleUrl: './site.scss',
})
export class Site implements OnInit {
  isFormView = signal<boolean>(false);
  formobj: ISite = new ISite();
  masterserv = inject(MasterService);
  SitesData: ISite[] = [];
  propertyList: IProperty[] = [];
  
  @ViewChild('propertyModel') modal: ElementRef | undefined;
  currentSiteId: number = 0;

  propertyType$: Observable<IPropertyType[]> = new Observable<IPropertyType[]>();
  propertyForm: FormGroup = new FormGroup({});

  constructor() {
    this.propertyType$ = this.masterserv.getAllPropertyType().pipe(
      map((item: IapiResponseModel) => {
        return item.data;
      }),
    );
    this.initializeForm();
  }

  ngOnInit(): void {
    this.getAllSites();
  }

  initializeForm() {
    this.propertyForm = new FormGroup({
      propertyId: new FormControl(0),
      propertyNo: new FormControl(''),
      facing: new FormControl(''),
      totalArea: new FormControl(''),
      rate: new FormControl(''),
      siteId: new FormControl(this.currentSiteId),
    });
  }

  getAllSites() {
    this.masterserv.getAllSites().subscribe((res: IapiResponseModel) => {
      this.SitesData = res.data;
    });
  }

    getProperties() {
    this.masterserv.getAllPropertyMasters().subscribe((res: IapiResponseModel) => {
      this.SitesData = res.data.filter((m:any) => m.siteId == this.currentSiteId  );
    });
  }

  openModal(data: ISite) {
    
    this.currentSiteId = data.siteId;
     this.initializeForm();
    this.getProperties();
    if (this.modal) {
      this.modal.nativeElement.style.display = 'block';
    }
  }

  closeModal() {
    if (this.modal) {
      this.modal.nativeElement.style.display = 'none';
    }
  }

  toggleView() {
    this.isFormView.set(!this.isFormView());
  }

  onEdit(data: ISite) {
    this.formobj = data;
    this.toggleView();
  }

  onUpdate() {
    this.masterserv.updateSite(this.formobj).subscribe((res: IapiResponseModel) => {
      if (res.result) {
        alert('record saved successfuly ');
        this.getAllSites();
        this.toggleView();
      } else {
        alert(res.message);
      }
    });
  }

  onDelete(data: ISite) {
    const isDelete = confirm('Are you sure you want to delete ');
    if (isDelete) {
      this.masterserv.deleteSite(data.siteId).subscribe((res: IapiResponseModel) => {
        if (res.result) {
          alert('record delted successfuly ');
          this.getAllSites();
        } else {
          alert(res.message);
        }
      });
    }
  }

  onSave() {
    this.masterserv.saveSite(this.formobj).subscribe((res: IapiResponseModel) => {
      if (res.message) {
        alert('record saved successfuly ');
        this.getAllSites();
        this.toggleView();
      } else {
        alert(res.message);
      }
    });
  }

  onSubmit(){
    this.masterserv.saveProperty(this.propertyForm.value).subscribe((res: IapiResponseModel) => {
      if (res.message) {
        alert('record saved successfuly ');
        this.getAllSites();
        this.toggleView();
      } else {
        alert(res.message);
      }
    });
  }
}
