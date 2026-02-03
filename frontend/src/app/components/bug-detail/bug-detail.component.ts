import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BugService } from '../../services/BugService';

@Component({
  selector: 'app-bug-detail',
  templateUrl: './bug-detail.component.html',
  styleUrls: ['./bug-detail.component.css']
})
export class BugDetailComponent implements OnInit {
  bug: any = null;
  loading: boolean = true;
  errorMessage: string = '';
  successMessage: string = '';

  // Per editar l'status
  editingStatus: boolean = false;
  newStatus: string = '';

  // Per afegir comentaris
  newComment: string = '';
  addingComment: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bugService: BugService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadBug(id);
    }
  }

  loadBug(id: string): void {
    this.loading = true;
    this.bugService.getReport(id).subscribe(
      (response: any) => {
        this.bug = response;
        this.newStatus = response.status;
        this.loading = false;
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error carregant el bug';
        this.loading = false;
      }
    );
  }

  enableStatusEdit(): void {
    this.editingStatus = true;
  }

  cancelStatusEdit(): void {
    this.editingStatus = false;
    this.newStatus = this.bug.status;
  }

  saveStatus(): void {
    if (this.newStatus === this.bug.status) {
      this.editingStatus = false;
      return;
    }

    this.bugService.updateBug(this.bug._id, this.newStatus).subscribe(
      (response: any) => {
        this.bug.status = this.newStatus;
        this.editingStatus = false;
        this.successMessage = 'Status actualitzat correctament!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error actualitzant l\'status';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    );
  }

  submitComment(): void {
    if (!this.newComment.trim()) {
      this.errorMessage = 'El comentari no pot estar buit';
      setTimeout(() => this.errorMessage = '', 3000);
      return;
    }

    this.addingComment = true;
    this.bugService.addComment(this.bug._id, this.newComment).subscribe(
      (response: any) => {
        this.bug.additionalComments.push(this.newComment);
        this.newComment = '';
        this.addingComment = false;
        this.successMessage = 'Comentari afegit correctament!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error afegint el comentari';
        this.addingComment = false;
        setTimeout(() => this.errorMessage = '', 3000);
      }
    );
  }

  deleteBug(): void {
    if (!confirm('Estàs segur que vols eliminar aquest bug?')) {
      return;
    }

    this.bugService.deleteBug(this.bug._id).subscribe(
      (response: any) => {
        this.successMessage = 'Bug eliminat correctament!';
        setTimeout(() => {
          this.router.navigate(['/bugs']);
        }, 1500);
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error eliminant el bug';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/bugs']);
  }

  getSeverityClass(severity: number): string {
    if (severity >= 8) return 'severity-critical';
    if (severity >= 5) return 'severity-medium';
    return 'severity-low';
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Open': return 'status-open';
      case 'Work in progress': return 'status-progress';
      case 'Solved': return 'status-solved';
      default: return '';
    }
  }
}
