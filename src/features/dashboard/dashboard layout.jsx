import { useState } from "react";
import Navbar from '../../components/layout/navbar';
import SummaryCards from "./summarycards.jsx";
import ClientList from "../clients/clientlist";
import ClientForm from "../clients/clientform";
import InvoiceForm from "../invoices/invoiceform";
import InvoiceList from "../invoices/invoicelist";
import { initialclients, initialinvoices } from "../../data/mocklogin";

export default function DashboardLayout({ user, onLogout }) {
	const [activeTab, setActiveTab] = useState("clients");
	const [clients, setClients] = useState(initialclients);
	const [invoices, setInvoices] = useState(initialinvoices);
	return (
		<div className="min-h-screen bg-slate-50 font-sans pb-12">
			<Navbar
				activeTab={activeTab}
				setActiveTab={setActiveTab}
				user={user}
				onLogout={onLogout}
			/>

			<main className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 animate-in fade-in duration-500">
				<SummaryCards invoices={invoices} />

				{activeTab === "clients" && (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
						<div className="lg:col-span-1">
							<ClientForm setClients={setClients} />
						</div>
						<div className="lg:col-span-2">
							<ClientList
								clients={clients}
								setClients={setClients}
								setInvoices={setInvoices}
							/>
						</div>
					</div>
				)}

				{activeTab === "invoices" && (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
						<div className="lg:col-span-1">
							<InvoiceForm
								invoices={invoices}
								clients={clients}
								setInvoices={setInvoices}
							/>
						</div>
						<div className="lg:col-span-2">
							<InvoiceList
								invoices={invoices}
								setInvoices={setInvoices}
								clients={clients}
							/>
						</div>
					</div>
				)}
			</main>
		</div>
	);
}
