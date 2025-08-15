// Sales Employee Component
class SalesEmployee extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      // Render sales employee details
      this.shadowRoot.innerHTML = `
        <div>Sales Employee: ${this.getAttribute('name')}</div>
      `;
    }
  }
  customElements.define('sales-employee', SalesEmployee);
  
  // Technical Employee Component
  class TechnicalEmployee extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      // Render technical employee details
      this.shadowRoot.innerHTML = `
        <div>Technical Employee: ${this.getAttribute('name')}</div>
      `;
    }
  }
  customElements.define('technical-employee', TechnicalEmployee);
  
  // Tabs Component
  class TabsComponent extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.selectedDepartment = 'sales'; // Default selected department
      // Render tabs
      this.shadowRoot.innerHTML = `
        <button id="sales-tab">Sales</button>
        <button id="technical-tab">Technical</button>
        <div id="employee-list"></div>
      `;
  
      // Add click event listeners to tabs
      const salesTab = this.shadowRoot.getElementById('sales-tab');
      const technicalTab = this.shadowRoot.getElementById('technical-tab');
      salesTab.addEventListener('click', () => this.changeTab('sales'));
      technicalTab.addEventListener('click', () => this.changeTab('technical'));
    }
  
    changeTab(department) {
      // Update the selected department
      this.selectedDepartment = department;
  
      // Clear existing employee list
      const employeeList = this.shadowRoot.getElementById('employee-list');
      employeeList.innerHTML = '';
  
      // Render the corresponding department's employees
      if (department === 'sales') {
        // Render Sales employees
        const employee1 = document.createElement('sales-employee');
        employee1.setAttribute('name', 'John Doe');
        employeeList.appendChild(employee1);
  
        // Add more Sales employees as needed
      } else if (department === 'technical') {
        // Render Technical employees
        const employee2 = document.createElement('technical-employee');
        employee2.setAttribute('name', 'Jane Smith');
        employeeList.appendChild(employee2);
  
        // Add more Technical employees as needed
      }
    }
  }
  customElements.define('tabs-component', TabsComponent);
  