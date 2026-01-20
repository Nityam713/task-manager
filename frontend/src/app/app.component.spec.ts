import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { TaskService } from './services/task.service';
import { of } from 'rxjs';

/**
 * Unit Tests for AppComponent
 */
describe('AppComponent', () => {
  let component: AppComponent;
  let taskService: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', ['getAllTasks', 'getStatistics']);

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy }
      ]
    }).compileComponents();

    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
    taskService.getAllTasks.and.returnValue(of([]));
    taskService.getStatistics.and.returnValue(of({}));

    const fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have title "Task Manager"', () => {
    expect(component.title).toEqual('Task Manager');
  });

  it('should load tasks on init', () => {
    expect(taskService.getAllTasks).toHaveBeenCalled();
  });

  it('should load statistics on init', () => {
    expect(taskService.getStatistics).toHaveBeenCalled();
  });
});

