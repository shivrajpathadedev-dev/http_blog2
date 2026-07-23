import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { IPost } from 'src/app/models/post';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { PostFormComponent } from '../post-form/post-form.component';
import { BlogService } from 'src/app/services/blog.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() post!: IPost;
  @Output() postRemoved = new EventEmitter<string>();
  constructor(
    private _matDialog: MatDialog,
    private _blogservice: BlogService,
    private _snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onEditPost() {
    let matConfig = new MatDialogConfig();
    matConfig.width = '450px';
    matConfig.disableClose = true;
    matConfig.data = this.post
    this._matDialog.open(PostFormComponent, matConfig);
  }

  onRemovePost() {
    let matconfig = new MatDialogConfig()
    matconfig.width = '450px';
    matconfig.disableClose = true;
    matconfig.data = `Are You sure do you want to remove This Blog!!`
    let matDialog = this._matDialog.open(GetConfirmComponent, matconfig)
    matDialog.afterClosed()
      .subscribe(res => {
        if (res) {
          this._blogservice.removePost(this.post.userId)
            .subscribe({
              next: data => {
                this.postRemoved.emit(this.post.userId);
                this._snackbar.opensnackbar('Post deleted successfully');
              },
              error: err => {
                console.log(err);
              }
            });
        }
      })
     }

}
