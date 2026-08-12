import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutHeader } from './layout-header/layout-header';
import { LayoutFooter } from './layout-footer/layout-footer';

@Component({
  selector: 'app-general-layout',
  imports: [RouterOutlet, LayoutHeader, LayoutFooter],
  templateUrl: './general-layout.html',
  styleUrl: './general-layout.css',
})
export class GeneralLayout {}
