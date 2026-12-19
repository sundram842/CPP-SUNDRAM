import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { ActivatedRoute, Router } from '@angular/router';
import { VerifyEmailService } from '../../services/verify-email/verify-email.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-email-verified',
  standalone: true,
  imports: [CommonModule, SharedModule, MaterialModule],
  templateUrl: './email-verified.component.html',
  styleUrls: ['./email-verified.component.scss'],
})
export class EmailVerifiedComponent implements OnInit {
  public token!: string;

  public emailResponse!: boolean;

  public showError?: boolean;

  public errorMessage?: string;

  public domain!: string;

  public domainName?: string;

  public emailVerifyLoading?: boolean;

  constructor(
    private activateRoute: ActivatedRoute,
    private readonly verifyEmailService: VerifyEmailService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.domain = window.location.hostname;
    this.activateRoute.queryParams.subscribe((params) => {
      this.token = params.token;
    });
    this.verifyEmail();
    this.getDomainDetails();
  }

  async verifyEmail(): Promise<void> {
    const response = await firstValueFrom(
      this.verifyEmailService.verifyEmailToken(this.token),
    );
    try {
      if (response.success) {
        this.emailResponse = response.success;
      } else {
        this.showError = true;
        this.errorMessage = response.message;
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getDomainDetails(): Promise<void> {
    this.emailVerifyLoading = true;
    try {
      const response = await firstValueFrom(
        this.verifyEmailService.getDetailsFromDomain(this.domain),
      );
      if (response.success) {
        this.domainName = response.responseData?.name;
      } else {
        this.errorMessage = response.message;
      }
    } catch (error) {
      console.log(error);
    } finally {
      this.emailVerifyLoading = false;
    }
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
