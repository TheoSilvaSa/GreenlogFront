
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, CommonModule],
})
export class LoginComponent {
  username = signal('');
  password = signal('');
  errorMessage = signal('');
  
  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.errorMessage.set('');
    if (this.authService.login(this.username(), this.password())) {
      this.router.navigate(['/']);
    } else {
      this.errorMessage.set('Usuário ou senha inválidos.');
    }
  }
}
