import { Routes } from '@angular/router';
//import { RegVeh } from './components/reg-veh/reg-veh';
import { Login } from './components/login/login';
//import { Home } from './components/home/home';
import { ShowServicehistory } from './components/show-servicehistory/show-servicehistory';
import { Techhome } from './components/techhome/techhome';
import { ShowScheduleservice } from './components/show-scheduleservice/show-scheduleservice';
import { CompleteServiceComponent } from './components/complete-service/complete-service';
import { Layout } from './components/layout/layout';
import { ShowDueService } from './show-due-service/show-due-service';
import { AddVehicles } from './add-vehicles/add-vehicles';
import { ShowVehicle } from './show-vehicle/show-vehicle';
import { ShowSchedules } from './show-schedules/show-schedules';
import { AddTechnician } from './add-technician/add-technician';
import { ShowTechnician } from './show-technician/show-technician';
import { Assign } from './assign/assign';
import { AssignTechnician } from './assign-technician/assign-technician';
import { AddOdometer } from './add-odometer/add-odometer';
import { Navigation } from './navigation/navigation';
import { Dashboard } from './dashboard/dashboard';
import { ShowAssignedService } from './show-assigned-service/show-assigned-service';
import { ShowInProgressService } from './show-in-progress-service/show-in-progress-service';
import { ShowCompletedService } from './show-completed-service/show-completed-service';
import { ShowUpcomingService } from './show-upcoming-service/show-upcoming-service';
import { ShowServicecompleted } from './components/show-servicecompleted/show-servicecompleted';
import { ShowProfile } from './components/show-profile/show-profile';
import { ShowParticularvhistory } from './show-particularvhistory/show-particularvhistory';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },

    // Technician Wrapper (Contains only Tech links)
    {
        path: 'tech-portal', 
        component: Layout, // This Layout has the 'Tech' sidebar
        canActivate:[authGuard],
        children: [
            { path: 'techhome', component: Techhome },
            { path: 'show-scheduleservice', component: ShowScheduleservice },
            { path: 'complete-service/:id', component: CompleteServiceComponent },
            {path:'show-servicecompleted',component:ShowServicecompleted},
            {path:'show-profile',component:ShowProfile}
        ]
    },

    // Manager Wrapper (Contains all Manager links)
    {
        path: 'manager-portal',
        component: Navigation, // This component acts as the Layout for the Manager
        canActivate:[authGuard],
        children: [
            { path: 'dashboard',component: Dashboard },
            { path: 'showDueSchedules', component: ShowDueService },
            { path: 'addVehicle', component: AddVehicles },
            { path: 'showVehicle', component: ShowVehicle },
            { path: 'showSchedules', component: ShowSchedules },
            { path: 'addTechnician', component: AddTechnician },
            { path: 'showTechnicians', component: ShowTechnician },
            { path: 'assign/:id', component: Assign },
            { path: 'assign-technician/:id', component: AssignTechnician },
            { path: 'addOdometer', component: AddOdometer },
            { path: 'showAssignedService', component: ShowAssignedService },
            { path: 'showIn-progressService', component: ShowInProgressService },
            { path: 'show-CompletedService', component: ShowCompletedService },
            { path: 'Show-UpcomingService', component: ShowUpcomingService },
            { path:'show-particularvhistory/:id',component:ShowParticularvhistory }
        ]
    }
];
