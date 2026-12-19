import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss'],
})
export class NotFoundComponent implements OnInit {
  public unKnownUrl?: string;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.activatedRoute.url.subscribe((data) => {
      console.log(data);
      let path = '';
      data.forEach((e) => {
        path += path ? `/${e.path}` : `${e.path}`;
      });
      if (path !== '404') {
        this.router.navigate(['404'], { queryParams: { url: path } });
      }
    });

    this.activatedRoute.queryParams.subscribe((data) => {
      this.unKnownUrl = data.url;
    });
  }
}
