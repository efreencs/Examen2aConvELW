import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BugService } from '../../services/BugService';

@Component({
  selector: 'app-create-bug',
  templateUrl: './create-bug.component.html',
  styleUrls: ['./create-bug.component.css']
})
export class CreateBugComponent {
  bugForm = {
    bug_description: '',
    reproduction_steps: '',
    severity: 1,
    additional_comments: '',
    status: 'Open'
  };

  isSaving: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private bugService: BugService,
    private router: Router
  ) {}

  createBug(): void {
    // Validacions
    if (!this.bugForm.bug_description || !this.bugForm.reproduction_steps || !this.bugForm.severity) {
      this.errorMessage = 'Els camps descripció, passos de reproducció i severity són obligatoris';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';

    // Convertir additional_comments de string a array
    const bugData = {
      bug_description: this.bugForm.bug_description,
      reproduction_steps: this.bugForm.reproduction_steps,
      severity: this.bugForm.severity,
      additional_comments: this.bugForm.additional_comments 
        ? this.bugForm.additional_comments.split('\n').filter(c => c.trim())
        : [],
      status: this.bugForm.status
    };

    this.bugService.createBug(bugData).subscribe(
      (response: any) => {
        this.successMessage = 'Bug creat correctament!';
        this.isSaving = false;
        setTimeout(() => {
          this.router.navigate(['/bugs']);
        }, 1500);
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error creant el bug';
        this.isSaving = false;
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/bugs']);
  }
}
