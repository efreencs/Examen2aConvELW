import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '@services/UserService';
import { LoanService } from '@services/LoanService';
import { BookService } from '@services/BookService';
import { AuthService } from '@services/AuthService';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  userName: string = '';
  activeLoans: number = 0;
  totalBooks: number = 0;
  loading: boolean = true;

  constructor(
    private userService: UserService,
    private loanService: LoanService,
    private bookService: BookService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    // Obtenir perfil de l'usuari
    this.userService.getProfile().subscribe(
      (user: any) => {
        this.userName = user.nom || 'Usuari';
      },
      (error: any) => {
        console.log('Error carregant perfil', error);
      }
    );

    // Obtenir els meus préstecs actius
    this.loanService.getMyLoansUser().subscribe(
      (loans: any) => {
        // Filtrar només préstecs actius
        const activeLoans = (loans || []).filter((loan: any) => loan.estat === 'ACTIU');
        this.activeLoans = activeLoans.length;
      },
      (error: any) => {
        console.log('Error carregant préstecs', error);
      }
    );

    // Obtenir tots els llibres
    this.bookService.getAllBooks().subscribe(
      (books: any) => {
        this.totalBooks = books.length || 0;
        this.loading = false;
      },
      (error: any) => {
        console.log('Error carregant llibres', error);
        this.loading = false;
      }
    );
  }

  goToBooks(): void {
    this.router.navigate(['/books']);
  }

  goToLoans(): void {
    this.router.navigate(['/my-loans']);
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
