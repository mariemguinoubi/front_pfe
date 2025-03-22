import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  
  // Define the columns we want to display in the table
  displayedColumns: string[] = ['firstName', 'email', 'role', 'image', 'actions'];

  // Example static data (mocked) of users 
  filteredDataSource = [
    { id: 1, firstName: 'John', email: 'john.doe@example.com', role: 'doctor', image: 'assets/images/johng' },
    { id: 2, firstName: 'Jane', email: 'jane.doe@example.com', role: 'doctor',image: 'assets/images/jane.jpg' },
    { id: 3, firstName: 'Alice', email: 'alice.smith@example.com', role: 'Radiologue',image: 'assets/images/alice.jpg' },
  ];

  constructor() { }

  ngOnInit(): void {
    // No logic to add if you're not connected to a backend
  }

  // Simulate deleting a user with a confirmation
  deleteUser(id: number) {
    const confirmed = window.confirm('Are you sure you want to delete this user?');
    if (confirmed) {
      console.log(`User with ID ${id} deleted`);
      // Remove the user from the list
      this.filteredDataSource = this.filteredDataSource.filter(user => user.id !== id);
    } else {
      console.log(`Deletion of user with ID ${id} cancelled`);
    }
  }

  // Simulate a reporting action with confirmation
  signalUser(id: number) {
    const confirmed = window.confirm('Are you sure you want to report this user?');
    if (confirmed) {
      console.log(`User with ID ${id} reported`);
      // Report the user logic here
    } else {
      console.log(`Reporting of user with ID ${id} cancelled`);
    }
  }
}
