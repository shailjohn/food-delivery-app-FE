import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RestaurantListingComponent } from './components/restaurant-listing.component';
import { OrderSummaryComponent } from '../order-summary/component/order-summary.component';

const routes: Routes = [
  { path: 'restaurant-listing', component: RestaurantListingComponent },
   { path: 'orderSummary', component: OrderSummaryComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RestaurantListingRoutingModule { }
