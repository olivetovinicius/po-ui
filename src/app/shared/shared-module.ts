import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PoModule } from '@po-ui/ng-components';
import { PoTemplatesModule } from '@po-ui/ng-templates';
import { RouterModule } from '@angular/router';
import { ProtheusLibCoreModule } from '@totvs/protheus-lib-core';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
  ],
  exports: [
    PoModule,
    PoTemplatesModule,
    RouterModule,
    ProtheusLibCoreModule
  ]
})
export class SharedModule {}
