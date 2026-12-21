import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedModule } from './shared/shared-module';
import { Toolbar } from './toolbar/toolbar';
import { ProAppConfigService } from '@totvs/protheus-lib-core';

import { PoMenuItem, PoMenuModule, PoPageModule, PoToolbarModule } from '@po-ui/ng-components';
@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    PoToolbarModule,
    PoMenuModule,
    PoPageModule,
    SharedModule,
    Toolbar
],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  constructor(private proAppConfigService: ProAppConfigService) { 
    
  }

  readonly menus: Array<PoMenuItem> = [ 
    { label: 'Sair', action: () => this.closeApp(), icon: 'an an-caret-line-right', shortLabel: 'Sair' }
  ]

  closeApp(): void {
    if (this.proAppConfigService.insideProtheus()) {
      this.proAppConfigService.callAppClose();
    } else {
      alert('O App não está sendo executado dentro do Protheus.');
    }
  }
}
