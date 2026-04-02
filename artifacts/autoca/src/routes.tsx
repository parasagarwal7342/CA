import { Switch, Route, Redirect } from "wouter";
import { useAuth } from "@/contexts/AuthContext";

import ConsumerDashboard from "@/pages/consumer/Dashboard";
import ConsumerDocuments from "@/pages/consumer/Documents";
import Compliance from "@/pages/consumer/Compliance";
import LexPulse from "@/pages/consumer/LexPulse";
import Stocks from "@/pages/consumer/Stocks";
import Legal from "@/pages/consumer/Legal";
import AiAssistant from "@/pages/consumer/AiAssistant";

import CADashboard from "@/pages/ca/Dashboard";
import Flagged from "@/pages/ca/Flagged";
import Clients from "@/pages/ca/Clients";
import Blockchain from "@/pages/ca/Blockchain";

import FirmDashboard from "@/pages/firm/Dashboard";
import FirmUsers from "@/pages/firm/Users";
import FirmReports from "@/pages/firm/Reports";

import OwnerDashboard from "@/pages/owner/Dashboard";
import OwnerUsers from "@/pages/owner/Users";
import OwnerTenants from "@/pages/owner/Tenants";
import OwnerLexPulse from "@/pages/owner/LexPulse";

import GenericPage from "@/pages/GenericPage";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component, role, ...rest }: any) {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) return <Redirect to="/login" />;
  if (role && user?.role !== role && user?.role !== 'owner') return <Redirect to="/login" />;

  return <Component {...rest} />;
}

export default function AppRoutes() {
  return (
    <Switch>
      {/* Consumer Routes */}
      <Route path="/dashboard" component={() => <ProtectedRoute component={ConsumerDashboard} role="consumer" />} />
      <Route path="/documents" component={() => <ProtectedRoute component={ConsumerDocuments} role="consumer" />} />
      <Route path="/compliance" component={() => <ProtectedRoute component={Compliance} role="consumer" />} />
      <Route path="/lexpulse" component={() => <ProtectedRoute component={LexPulse} role="consumer" />} />
      <Route path="/stocks" component={() => <ProtectedRoute component={Stocks} role="consumer" />} />
      <Route path="/legal" component={() => <ProtectedRoute component={Legal} role="consumer" />} />
      <Route path="/ai-assistant" component={() => <ProtectedRoute component={AiAssistant} role="consumer" />} />
      
      {/* CA Routes */}
      <Route path="/ca/dashboard" component={() => <ProtectedRoute component={CADashboard} role="ca" />} />
      <Route path="/ca/flagged" component={() => <ProtectedRoute component={Flagged} role="ca" />} />
      <Route path="/ca/clients" component={() => <ProtectedRoute component={Clients} role="ca" />} />
      <Route path="/ca/blockchain" component={() => <ProtectedRoute component={Blockchain} role="ca" />} />
      <Route path="/ca/ai-assistant" component={() => <ProtectedRoute component={AiAssistant} role="ca" />} />
      
      {/* Firm Routes */}
      <Route path="/firm/dashboard" component={() => <ProtectedRoute component={FirmDashboard} role="firm" />} />
      <Route path="/firm/users" component={() => <ProtectedRoute component={FirmUsers} role="firm" />} />
      <Route path="/firm/reports" component={() => <ProtectedRoute component={FirmReports} role="firm" />} />
      <Route path="/firm/lexpulse" component={() => <ProtectedRoute component={LexPulse} role="firm" />} />
      <Route path="/firm/blockchain" component={() => <ProtectedRoute component={Blockchain} role="firm" />} />
      
      {/* Owner Routes */}
      <Route path="/owner/dashboard" component={() => <ProtectedRoute component={OwnerDashboard} role="owner" />} />
      <Route path="/owner/users" component={() => <ProtectedRoute component={OwnerUsers} role="owner" />} />
      <Route path="/owner/tenants" component={() => <ProtectedRoute component={OwnerTenants} role="owner" />} />
      <Route path="/owner/blockchain" component={() => <ProtectedRoute component={Blockchain} role="owner" />} />
      <Route path="/owner/lexpulse" component={() => <ProtectedRoute component={OwnerLexPulse} role="owner" />} />

      <Route component={NotFound} />
    </Switch>
  );
}