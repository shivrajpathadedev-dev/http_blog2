import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IPost } from 'src/app/models/post';
import { BlogService } from 'src/app/services/blog.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
import { SpinnerService } from 'src/app/services/spinner.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
postform!: FormGroup;
  isInEditmode: boolean = false;
  post!: IPost;
  constructor(
    private _matdilogRef: MatDialogRef<PostFormComponent>,
   @Inject(MAT_DIALOG_DATA) public data: IPost,
    private _blogservice: BlogService,
    private _snackbar: SnackbarService,
    private _spinner:SpinnerService
  ) { }

ngOnInit(): void {
  this.createPost();

  if (this.data) {
    this.isInEditmode = true;
    this.post = this.data;

    this.postform.patchValue({
      title: this.data.title,
      author: this.data.author,
      body: this.data.body
    });
  }
}

  createPost() {
    this.postform = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      author: new FormControl(null, [Validators.required]),
      body: new FormControl(null, [Validators.required])
    });
  }


  onPostSubmit() {
    if (this.postform.invalid) {
      this.postform.markAllAsTouched();
      return;
    } else {
      let postData = this.postform.value;
      this._blogservice.addPost(postData)
        .subscribe({
          next: data => {
            this.postform.reset();
            this._matdilogRef.close({
              ...postData
            });
            this._blogservice.UpdateSub$.next(data.data)
            this._blogservice.isineditmode$.next(false)
            this._snackbar.opensnackbar(data.message);
          },
          error: err => {
            console.log(err);
              this._spinner.emitLoadingFlag(false)
          }
        });
    }
  }

  onUpdatePost() {
    if (this.postform.invalid) {
      this.postform.markAllAsTouched();
    } else {
      let postData: IPost = this.postform.value;
      this._blogservice.updatePost({
          ...postData,
          userId: this.post.userId
        })
        .subscribe({
          next: data => {
            console.log(data);
            this.postform.reset();
            this._blogservice.UpdateSub$.next(data.data);
              this._spinner.emitLoadingFlag(false)
            this._blogservice.isineditmode$.next(true)
            this._matdilogRef.close({
              ...postData,
              userId: this.post.userId
            });
            this._snackbar.opensnackbar(data.message);
          },
          error: err => {
            console.log(err);
          }
        });
    }
  }

  onCancel() {
    this._matdilogRef.close(false);
    }
}
