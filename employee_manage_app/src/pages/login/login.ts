import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  loginObj: any = {
    email: '',
    contactNo: ''
  };

  http = inject(HttpClient);
  router = inject(Router);

  onLogin() {
  console.log('Login payload:', this.loginObj);

  this.http.post('https://localhost:7266/api/EmployeeMaster/login', this.loginObj).subscribe({
    next: (result: any) => {
      console.log('Login response:', result);
      const userData = result?.data ?? result;
      if (!userData || typeof userData !== 'object') {
        alert('Login failed: user details not returned from server.');
        return;
      }
      localStorage.setItem('empLoginUser', JSON.stringify(userData));
      this.router.navigateByUrl('/dashboard');
    },
    error: (error: any) => {
      console.error('Login error:', error);
      alert(error?.error?.message ?? 'Login failed.');
    }
  });
}
}
