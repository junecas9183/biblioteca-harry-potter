import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';

import { ComponentsModule } from '../../components/components.module';
import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

@NgModule({
  imports: [CommonModule, IonicModule, ComponentsModule, HomePageRoutingModule],
  declarations: [HomePage],
})
export class HomePageModule {}
