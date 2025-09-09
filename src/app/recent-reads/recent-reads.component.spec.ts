import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentReadsComponent } from './recent-reads.component';

describe('RecentReadsComponent', () => {
  let component: RecentReadsComponent;
  let fixture: ComponentFixture<RecentReadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecentReadsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecentReadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
