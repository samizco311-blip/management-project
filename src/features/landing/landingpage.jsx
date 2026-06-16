import { 
    DollarSign,
     ArrowRight,
      User,
       FileText,
        ShieldCheck,
      } from "lucide-react"
export default function LandingPage({onNavigateLogin}) {
    return (
        <>
        <div className="  min-h-screen flex flex-col items-center justify-center p-6 text-center">
            <div className="max-w-3xl animate-fade-in slide-in-from-bottom-4duration-700">
                <div className="mx-auto bg-blue-100 text-blue-600
                 w-20 h-20 flex items-center justify-center rounded-2xl mb-8 shadow-sm">
                    <DollarSign />
                </div>
                <h1 className="text-4xl bg-linear-to-r to-indigo-600 from-cyan-500 bg-clip-text text-transparent md:text-6xl font-extrabold text-center
                  tracking-tight mb-6">simplify your 
                 <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent"> 2k billing</span>
                 </h1>
                <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                    Simplify your 2k billing with our intuitive platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onClick={onNavigateLogin} className="flex items-center justify-center gap-2 bg-linear-to-r
                     from-indigo-600 to-cyan-500  hover:from-cyan-600 text-white px-8 py-4 
                     font-semibold rounded-xl text-lg transition-all">
                        Get billing started <ArrowRight />
                        </button>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <User className="w-8 h-8 text-blue-600 md-4"/>
                        <h3 className="font-bold ">Client Directory</h3>
                        <p>Manage all your client information in one place.</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <FileText className="w-8 h-8 text-blue-600 md-4"/>
                        <h3 className="font-bold ">Instant Invoicing</h3>
                        <p>Generate invoices instantly for your clients.</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <ShieldCheck className="w-8 h-8 text-blue-600 md-4"/>
                        <h3 className="font-bold">Secure Tracking</h3>
                        <p>Track your billing information securely.</p>
                    </div>
                </div>
            </div>
        </div>
        
        </>
    )
}