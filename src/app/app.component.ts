import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SpinnerService } from './services/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  islOading: boolean = false;

  constructor(
    private _spinnerService: SpinnerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this._spinnerService.isLoadingObj$.subscribe(flag => {
      console.log('APP SPINNER VALUE =>', flag);
      this.islOading = flag;
      this.cdr.detectChanges()
    });
  }
}