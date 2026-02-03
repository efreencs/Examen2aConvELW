import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BugService } from '../../services/BugService';

@Component({
  selector: 'app-bug-stats',
  templateUrl: './bug-stats.component.html',
  styleUrls: ['./bug-stats.component.css']
})
export class BugStatsComponent implements OnInit {
  stats: any = null;
  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private bugService: BugService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;
    this.bugService.getStats().subscribe(
      (response: any) => {
        this.stats = response;
        this.loading = false;
      },
      (error: any) => {
        this.errorMessage = error.error?.message || 'Error carregant les estadístiques';
        this.loading = false;
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/bugs']);
  }

  viewBugDetail(bugId: string): void {
    this.router.navigate(['/bugs', bugId]);
  }

  getStatusCount(status: string): number {
    if (!this.stats || !this.stats.bugsByStatus) return 0;
    const statusObj = this.stats.bugsByStatus.find((s: any) => s._id === status);
    return statusObj ? statusObj.count : 0;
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
