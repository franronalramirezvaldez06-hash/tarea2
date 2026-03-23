import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MenuLateralComponent } from './menu-lateral';

describe('MenuLateralComponent', () => {
  let component: MenuLateralComponent;
  let fixture: ComponentFixture<MenuLateralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuLateralComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuLateralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render 5 main menu items', () => {
    expect(component.mainMenu.length).toBe(5);
  });

  it('should render 2 other menu items', () => {
    expect(component.otherMenu.length).toBe(2);
  });

  it('should return svg path for known icon', () => {
    const path = component.getPath('grid');
    expect(path.length).toBeGreaterThan(0);
  });

  it('should return empty string for unknown icon', () => {
    expect(component.getPath('unknown-icon')).toBe('');
  });
});