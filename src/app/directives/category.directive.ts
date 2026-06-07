import { Directive, Renderer2, ElementRef, Input, OnChanges } from '@angular/core';

const CATEGORY_COLORS: Record<string, string> = {
  AI: '#6f42c1',
  'Front-End': '#0d6efd',
  'Back-End': '#198754',
  Mobile: '#fd7e14',
};

@Directive({
  selector: '[appCategory]',
  standalone: true,
})
export class CategoryDirective implements OnChanges {
  @Input() appCategory = '';

  constructor(private renderer: Renderer2, private el: ElementRef) {}

  ngOnChanges() {
    const color = CATEGORY_COLORS[this.appCategory] || '#6c757d';
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    this.renderer.setStyle(this.el.nativeElement, 'color', '#fff');
    this.renderer.setStyle(this.el.nativeElement, 'padding', '4px 10px');
    this.renderer.setStyle(this.el.nativeElement, 'borderRadius', '20px');
    this.renderer.setStyle(this.el.nativeElement, 'fontSize', '0.8rem');
    this.renderer.setStyle(this.el.nativeElement, 'fontWeight', '500');
  }
}
