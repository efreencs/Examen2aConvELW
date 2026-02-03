import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BugService } from '@services/BugService';

@Component({
  selector: 'app-bugs',
  templateUrl: './bugs.component.html',
  styleUrls: ['./bugs.component.css']
})
export class BugsComponent implements OnInit {
  bugs: any[] = [];
  loading: boolean = true;
  showModal: boolean = false;
  editingbug: any = null;
  selectedStatus: string = '';
  selectedSeverity: number | null = null;
  bugForm: any = {
    bug_description: '',
    reproduction_steps: '',
    severity: '',
    additional_Comments: '',
    status:'',
  };
  successMessage: string = '';
  errorMessage: string = '';
  isSaving: boolean = false;
  searchTerm: string = '';

  status: string[] = [
    'Open', 'Work in progress', 'Solved'
  ];
  constructor(
    private bugservice: BugService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBugs();
  }

  loadBugs(): void {
    const status = this.selectedStatus || undefined;
    const severity = this.selectedSeverity || undefined;
    
    this.bugservice.getBugsFiltrat(status, severity).subscribe(
      (response: any) => {
        this.bugs = response;
        this.loading = false;
      },
      (error: any) => {
        this.errorMessage = 'Error carregant els bugs';
        this.loading = false;
      }
    );
  }

  applyFilters(): void {
    this.loadBugs();
  }

  clearFilters(): void {
    this.selectedStatus = '';
    this.selectedSeverity = null;
    this.loadBugs();
  }

  
  openCreateModal(): void {
    this.editingbug = null;
    this.bugForm = {
      bug_description: '',
      reproduction_steps: '',
      severity: '',
      additional_Comments: '',
      status:'',
    };
    this.showModal = true;
  }

  openEditModal(bug: any): void {
    this.editingbug = bug;
    this.bugForm = { ...bug };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingbug = null;
    this.errorMessage = '';
  }

  saveBug(): void {
    if (!this.bugForm.status) {
      this.errorMessage = 'El camp status és obligatori.';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';

    if (this.editingbug) {
      this.bugservice.updateBug(this.editingbug._id, this.bugForm).subscribe(
        (response: any) => {
          this.isSaving = false;
          this.successMessage = 'Bug actualitzat correctament!';
          this.closeModal();
          this.loadBugs();
          setTimeout(() => this.successMessage = '', 3000);
        },
        (error: any) => {
          this.isSaving = false;
          this.errorMessage = error.error?.message || 'Error actualitzant el bug';
        }
      );
    } else {
      this.bugservice.createBug(this.bugForm).subscribe(
        (response: any) => {
          this.isSaving = false;
          this.successMessage = 'Bug creat correctament!';
          this.closeModal();
          this.loadBugs();
          setTimeout(() => this.successMessage = '', 3000);
        },
        (error: any) => {
          this.isSaving = false;
          this.errorMessage = error.error?.message || 'Error creant el bug';
        }
      );
    }
  }

  deleteBug(bug: any): void {
    if (!confirm(`Estàs segur que vols eliminar "${bug.titol}"?`)) return;

    this.bugservice.deleteBug(bug._id).subscribe(
      (response: any) => {
        this.successMessage = 'Bug eliminat correctament!';
        this.loadBugs();
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error eliminant el bug';
      }
    );
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
