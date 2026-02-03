import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Components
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
import { AdminBooksComponent } from '@components/admin/admin-books/admin-books.component';
import { AdminUsersComponent } from '@components/admin/admin-users/admin-users.component';
import { AdminLoansComponent } from '@components/admin/admin-loans/admin-loans.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'books', component: BooksComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'my-loans', component: MyLoansComponent, canActivate: [AuthGuard] },
  { path: 'bugs', component: BugsComponent, canActivate: [AuthGuard] },
  { path: 'bugs/create', component: CreateBugComponent, canActivate: [AuthGuard] },
  { path: 'bugs/stats', component: BugStatsComponent, canActivate: [AuthGuard] },
  { path: 'bugs/:id', component: BugDetailComponent, canActivate: [AuthGuard] },
  { path: 'admin/books', component: AdminBooksComponent, canActivate: [AuthGuard] },
  { path: 'admin/users', component: AdminUsersComponent, canActivate: [AuthGuard] },
  { path: 'admin/loans', component: AdminLoansComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
