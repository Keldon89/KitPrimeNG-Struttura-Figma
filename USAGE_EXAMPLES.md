# Usage Examples

Quick examples showing how to use the PrimeReact Component Kit.

## Basic Setup

```tsx
import { KitProvider } from './components/KitProvider';
import { Button } from './components';

export default function App() {
  return (
    <KitProvider>
      <Button label="Hello World" />
    </KitProvider>
  );
}
```

## Form Example

```tsx
import { useState } from 'react';
import { 
  Card, 
  InputText, 
  Password, 
  Button,
  FloatLabel 
} from './components';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Card title="Login" className="max-w-md mx-auto mt-8">
      <div className="flex flex-col gap-4">
        <FloatLabel>
          <InputText 
            id="username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
          <label htmlFor="username">Username</label>
        </FloatLabel>

        <FloatLabel>
          <Password 
            id="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            toggleMask
          />
          <label htmlFor="password">Password</label>
        </FloatLabel>

        <Button label="Sign In" icon="pi pi-sign-in" />
      </div>
    </Card>
  );
}
```

## Data Table Example

```tsx
import { DataTable, Column, Card, Tag } from './components';

function UsersList() {
  const users = [
    { id: 1, name: 'Anna Rossi', email: 'anna@example.com', status: 'Active' },
    { id: 2, name: 'Marco Bianchi', email: 'marco@example.com', status: 'Inactive' },
    { id: 3, name: 'Laura Verdi', email: 'laura@example.com', status: 'Active' }
  ];

  const statusTemplate = (rowData: any) => (
    <Tag 
      value={rowData.status} 
      severity={rowData.status === 'Active' ? 'success' : 'secondary'} 
    />
  );

  return (
    <Card title="Users">
      <DataTable value={users} stripedRows>
        <Column field="id" header="ID" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" />
        <Column field="status" header="Status" body={statusTemplate} />
      </DataTable>
    </Card>
  );
}
```

## Toast Notifications

```tsx
import { useRef } from 'react';
import { Toast, Button, Card } from './components';

function NotificationExample() {
  const toast = useRef<Toast>(null);

  const showSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Success',
      detail: 'Operation completed successfully',
      life: 3000
    });
  };

  return (
    <>
      <Toast ref={toast} />
      <Card title="Notifications">
        <Button label="Show Success" onClick={showSuccess} />
      </Card>
    </>
  );
}
```

## Dialog Example

```tsx
import { useState } from 'react';
import { Dialog, Button, Card } from './components';

function DialogExample() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Card title="Dialog Example">
        <Button label="Open Dialog" onClick={() => setVisible(true)} />
      </Card>

      <Dialog 
        header="Confirm Action" 
        visible={visible} 
        style={{ width: '50vw' }}
        onHide={() => setVisible(false)}
      >
        <p>Are you sure you want to proceed?</p>
        <div className="flex gap-2 mt-4">
          <Button label="Yes" onClick={() => setVisible(false)} />
          <Button label="No" severity="secondary" onClick={() => setVisible(false)} />
        </div>
      </Dialog>
    </>
  );
}
```

## Menu Example

```tsx
import { Menubar, Button } from './components';

function Navigation() {
  const items = [
    {
      label: 'File',
      icon: 'pi pi-file',
      items: [
        { label: 'New', icon: 'pi pi-plus' },
        { label: 'Open', icon: 'pi pi-folder-open' },
        { separator: true },
        { label: 'Exit', icon: 'pi pi-times' }
      ]
    },
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      items: [
        { label: 'Copy', icon: 'pi pi-copy' },
        { label: 'Paste', icon: 'pi pi-clone' }
      ]
    }
  ];

  const endContent = <Button label="Logout" icon="pi pi-sign-out" text />;

  return <Menubar model={items} end={endContent} />;
}
```

## Stepper (Multi-Step Form)

```tsx
import { useState } from 'react';
import { 
  Card, 
  Stepper, 
  StepperPanel, 
  InputText, 
  Button 
} from './components';

function MultiStepForm() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Card title="Registration">
      <Stepper activeStep={activeIndex} onChangeStep={(e) => setActiveIndex(e.index)}>
        <StepperPanel header="Personal Info">
          <div className="flex flex-col gap-3 p-4">
            <InputText placeholder="Full Name" />
            <InputText placeholder="Email" type="email" />
            <Button label="Next" onClick={() => setActiveIndex(1)} />
          </div>
        </StepperPanel>

        <StepperPanel header="Address">
          <div className="flex flex-col gap-3 p-4">
            <InputText placeholder="Street Address" />
            <InputText placeholder="City" />
            <div className="flex gap-2">
              <Button label="Back" severity="secondary" onClick={() => setActiveIndex(0)} />
              <Button label="Next" onClick={() => setActiveIndex(2)} />
            </div>
          </div>
        </StepperPanel>

        <StepperPanel header="Confirmation">
          <div className="p-4">
            <p>Review and confirm your information</p>
            <div className="flex gap-2 mt-4">
              <Button label="Back" severity="secondary" onClick={() => setActiveIndex(1)} />
              <Button label="Submit" severity="success" />
            </div>
          </div>
        </StepperPanel>
      </Stepper>
    </Card>
  );
}
```

## Custom Stat Card

```tsx
import { StatCard } from './components/custom';

function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard 
        title="Total Sales"
        value="€45,231"
        change="+12%"
        severity="success"
        icon="pi pi-shopping-cart"
      />
      <StatCard 
        title="New Customers"
        value="234"
        change="+8%"
        severity="info"
        icon="pi pi-users"
      />
      <StatCard 
        title="Active Projects"
        value="18"
        change="-2%"
        severity="warning"
        icon="pi pi-briefcase"
      />
      <StatCard 
        title="Completion Rate"
        value="87%"
        change="+5%"
        severity="success"
        icon="pi pi-chart-line"
      />
    </div>
  );
}
```

## Responsive Grid Layout

```tsx
import { Card, Button } from './components';

function ResponsiveLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      <Card title="Card 1">
        <p>Content for card 1</p>
        <Button label="Action" className="mt-3" />
      </Card>
      
      <Card title="Card 2">
        <p>Content for card 2</p>
        <Button label="Action" className="mt-3" />
      </Card>
      
      <Card title="Card 3">
        <p>Content for card 3</p>
        <Button label="Action" className="mt-3" />
      </Card>
    </div>
  );
}
```

## All examples use components from the kit

Import from `'./components'` to access all PrimeReact components with TypeScript support and consistent theming.
