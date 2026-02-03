import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from '@components/login/login.component';
import { RegisterComponent } from '@components/register/register.component';
import { HomeComponent } from '@components/home/home.component';
import { BooksComponent } from '@components/books/books.component';
import { ProfileComponent } from '@components/profile/profile.component';
import { MyLoansComponent } from '@components/my-loans/my-loans.component';
import { BugsComponent } from '@components/bugs/bugs.component';
import { CreateBugComponent } from '@components/create-bug/create-bug.component';
import { BugDetailComponent } from '@components/bug-detail/bug-detail.component';
import { BugStatsComponent } from '@components/bug-stats/bug-stats.component';

import { AuthService } from '@services/AuthService';
import { BookService } from '@services/BookService';
import { LoanService } from '@services/LoanService';
import { UserService } from '@services/UserService';
import { BugService } from '@services/BugService';
import { AuthInterceptor } from './interceptors/auth.interceptor';
import { AdminBooksComponent } from './components/admin/admin-books/admin-books.component';
import { AdminUsersComponent } from './components/admin/admin-users/admin-users.component';
import { AdminLoansComponent } from './components/admin/admin-loans/admin-loans.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    BooksComponent,
    ProfileComponent,
    MyLoansComponent,
    BugsComponent,
    CreateBugComponent,
    BugDetailComponent,
    BugStatsComponent,
    AdminBooksComponent,
    AdminUsersComponent,
    AdminLoansComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    AuthService,
    BookService,
    LoanService,
    UserService,
    BugService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
