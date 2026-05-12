import React, { useState } from 'react';
import {
  Search, Box, ChevronRight, ChevronDown, ArrowLeft, ArrowRight, FileText,
  FileArchive, Download, Settings, HelpCircle, Briefcase, Layers, Phone,
  HardDrive, LayoutDashboard, Component, Cpu, Binary, Filter, ChevronLeft
} from 'lucide-react';

// --- Types ---
type Spec = { label: string; value: string };
type DownloadFile = { name: string; type: 'pdf' | 'zip' | 'cad'; size: string };
type Faq = { q: string; a: string };
type CaseStudy = { client: string; title: string };

type Product = {
  id: string;
  name: string;
  model: string;
  category: string;
  overview: string;
  specs: Spec[];
  specTable: Spec[];
  downloads: DownloadFile[];
  faqs: Faq[];
  cases: CaseStudy[];
};

// --- Mock Data ---
const CATEGORIES = [
  {
    id: 'industrial-robots',
    name: '工业机械臂 (Industrial Robots)',
    children: [
      { id: 'cat-cobot', name: '协作机器人 (Cobots)' },
      { id: 'cat-6axis', name: '六轴机器人 (6-Axis)' },
      { id: 'cat-scara', name: 'SCARA 机器人' },
    ],
  },
  {
    id: 'amr-agv',
    name: '移动机器人 (AMR/AGV)',
    children: [
      { id: 'cat-pallet', name: '托盘搬运机器人' },
      { id: 'cat-heavy', name: '重载 AMR' },
    ],
  },
  {
    id: 'vision-systems',
    name: '机器视觉系统 (Vision Systems)',
    children: [
      { id: 'cat-2d', name: '2D 视觉相机' },
      { id: 'cat-3d', name: '3D 结构光轮廓仪' },
    ],
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p-elite-v2',
    name: '第三代高精度工业协作臂',
    model: 'Elite Arm V2',
    category: 'cat-cobot',
    overview: 'Elite Arm V2 专为高密度部署和人机协作场景设计。集成了最新的力控算法和防碰撞传感器，无需安全围栏即可部署。极大地缩短了自动化改造成本和耗时，是电子装配、精密点胶的理想资产。',
    specs: [
      { label: '最大负载', value: '10 kg' },
      { label: '工作半径', value: '1300 mm' },
      { label: '重复定位精度', value: '±0.03 mm' },
      { label: 'IP 等级', value: 'IP54' },
    ],
    specTable: [
      { label: '最大有效负载 (Payload)', value: '10 kg' },
      { label: '最大工作半径 (Reach)', value: '1300 mm' },
      { label: '自由度 (Degrees of Freedom)', value: '6 轴关节' },
      { label: '重复定位精度 (Repeatability)', value: '±0.03 mm (ISO 9283)' },
      { label: '工具端最大速度', value: '1.5 m/s' },
      { label: '额定功耗', value: '350 W' },
      { label: '防护等级 (IP Rating)', value: 'IP54 (控制箱 IP44)' },
      { label: '工作温度范围', value: '0°C ~ 50°C' },
      { label: '通信总线', value: 'EtherCAT / PROFINET / Modbus TCP' },
    ],
    downloads: [
      { name: 'Elite Arm V2 技术选型手册', type: 'pdf', size: '4.2 MB' },
      { name: '机械安装与底座法兰图纸', type: 'cad', size: '12.8 MB' },
      { name: '控制柜接线接线电气图', type: 'pdf', size: '2.1 MB' },
      { name: 'SDK 与驱动程序包 (v2.4.1)', type: 'zip', size: '85.4 MB' },
      { name: '安全评估指引与风险分析模型', type: 'pdf', size: '3.5 MB' },
    ],
    faqs: [
      { q: '如何处理启动时报力矩传感器零点漂移错误 (Error Code #E204)?', a: '请在伺服断电状态下，点击控制面板的“传感器重置”进行基准校准。若仍然报错，请排查法兰端是否在关机前悬挂了超重治具。' },
      { q: '支持第三方视觉摄像头的即插即用吗？', a: '支持。控制柜提供两个千兆以太网口用于视觉系统接入，并在官方 SDK 中预置了常见品牌（如 Cognex, Keyence）的通讯协议模板。' },
      { q: '在洁净室环境下的发热与颗粒排放指标如何？', a: '本型号无风扇设计，但在严苛的 ISO Class 5 洁净室中，建议采购专用的“洁净房特装版”，其表面喷涂和密封工艺升级为 IP65 原则。' },
    ],
    cases: [
      { client: 'X-Semi 半导体', title: '全天候晶圆搬运与上下料自动化升级' },
      { client: 'N-Auto 汽车零部件', title: '高精度涂胶与装配生产线集成' },
      { client: 'G-Tech 消费电子', title: '柔性产线中的螺丝锁付应用' },
    ]
  },
  {
    id: 'p-omni-c10',
    name: '全向移动复合重载系统',
    model: 'OmniBot C-10',
    category: 'cat-heavy',
    overview: '结合了全向麦克纳姆轮底盘和高扭矩执行机构，专为主机厂和重工行业设计，实现吨级重型物料的亚毫米级别精准对接与转运。',
    specs: [
      { label: '最大载重', value: '1500 kg' },
      { label: '导航方式', value: 'SLAM + 激光雷达' },
      { label: '对接精度', value: '±2 mm' },
      { label: '电池容量', value: '48V 100Ah LiFePO4' },
    ],
    specTable: [
      { label: '最大载重', value: '1500 kg' },
      { label: '对接精度', value: '±2 mm' },
    ],
    downloads: [],
    faqs: [],
    cases: []
  },
  {
    id: 'p-viso-x1',
    name: '工业级高速线扫相机',
    model: 'VisionMaster X1',
    category: 'cat-2d',
    overview: '超高帧率 2D 视觉检查系统，专为高速卷材、连续流生产线表观缺陷检测设计。',
    specs: [
      { label: '传感器分辨率', value: '8K' },
      { label: '最大行频', value: '100 kHz' },
      { label: '接口协议', value: 'Camera Link' },
      { label: '像素尺寸', value: '5 μm × 5 μm' },
    ],
    specTable: [],
    downloads: [],
    faqs: [],
    cases: []
  }
];

const ALL_DOWNLOADS = MOCK_PRODUCTS.flatMap(p => p.downloads.map(d => ({ ...d, product: p.name, productId: p.id, model: p.model })));
const ALL_CASES = MOCK_PRODUCTS.flatMap(p => p.cases.map(c => ({ ...c, product: p.name, productId: p.id, model: p.model })));

// --- Assets/UI ---
const LiquidCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-[22px] overflow-hidden ${className}`}>
    {children}
  </div>
);

const PillButton = ({ children, onClick, variant = 'primary', className = "" }: any) => {
  const base = "font-medium text-[14px] px-6 py-3 rounded-full cursor-pointer transition-all duration-300";
  const styles = {
    primary: "bg-[#17171c] hover:bg-black text-white shadow-md hover:shadow-lg",
    secondary: "bg-white/40 hover:bg-white/60 backdrop-blur-xl border border-white/60 text-[#212121]",
    outline: "border border-[#17171c] text-[#17171c] hover:bg-[#17171c] hover:text-white"
  };
  return (
    <button onClick={onClick} className={`${base} ${styles[variant as keyof typeof styles]} ${className}`}>
      {children}
    </button>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'catalog' | 'detail' | 'downloads' | 'cases'>('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({ 'industrial-robots': true });
  const [expandedFaqs, setExpandedFaqs] = useState<Record<number, boolean>>({});
  const [showFilters, setShowFilters] = useState(false);

  const handleProductClick = (p: Product) => {
    setSelectedProduct(p);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative font-sans text-[#212121] selection:bg-[#f1f5ff] selection:text-[#1863dc]">
      {/* Liquid Mesh Background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#edfce9] blur-[120px] opacity-70"></div>
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#f1f5ff] blur-[140px] opacity-80"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-[#f1f5ff] blur-[120px] opacity-60"></div>
        <div className="absolute inset-0 bg-[#eeece7]/20 backdrop-blur-[20px]"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-white/70 backdrop-blur-xl border-b border-white/40 flex items-center shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
        <div className="w-full max-w-[1440px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-[24px] tracking-tight text-[#17171c] flex items-center gap-2">
              Synapse <span className="font-sans font-normal text-slate-400 text-[16px] mt-1">// Asset Hub</span>
            </span>
            <div className="ml-12 hidden md:flex items-center gap-8 text-[14px] font-medium h-full pt-1">
              <button 
                onClick={() => setCurrentView('dashboard')} 
                className={`transition-colors cursor-pointer ${currentView === 'dashboard' ? 'text-[#1863dc] font-semibold' : 'text-slate-500 hover:text-[#17171c]'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setCurrentView('catalog')} 
                className={`transition-colors cursor-pointer ${currentView === 'catalog' ? 'text-[#1863dc] font-semibold' : 'text-slate-500 hover:text-[#17171c]'}`}
              >
                Catalog
              </button>
            </div>
          </div>
          <div className="flex items-center gap-6 text-[14px] text-slate-500">
            <button onClick={() => setCurrentView('downloads')} className={`hover:text-[#1863dc] transition-colors cursor-pointer ${currentView === 'downloads' ? 'text-[#1863dc]' : ''}`}>Downloads</button>
            <button onClick={() => setCurrentView('cases')} className={`hover:text-[#1863dc] transition-colors cursor-pointer ${currentView === 'cases' ? 'text-[#1863dc]' : ''}`}>Cases</button>
            <PillButton variant="primary" className="py-2 px-5 text-[13px]">
              Sign In
            </PillButton>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-[1440px] w-full mx-auto px-6 pt-[104px] pb-16 fade-in min-h-screen">
        
        {currentView === 'dashboard' && (
          <div className="max-w-[1024px] mx-auto">
             <div className="mb-12">
                 <h1 className="font-display text-[48px] md:text-[60px] font-bold text-[#17171c] leading-none tracking-tight">Ecosystem & Assets</h1>
                 <p className="text-[18px] text-slate-500 mt-4 max-w-[600px]">Manage and explore product configurations, engineering resources, and customer case studies.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <LiquidCard className="p-8">
                   <h3 className="text-[14px] font-medium text-slate-400 mb-6 font-mono uppercase">Products</h3>
                   <div className="flex items-baseline gap-3">
                      <span className="text-[48px] font-display font-bold text-[#17171c]">24,342</span>
                   </div>
                </LiquidCard>
                <LiquidCard className="p-8">
                   <h3 className="text-[14px] font-medium text-slate-400 mb-6 font-mono uppercase">Categories</h3>
                   <div className="flex items-baseline gap-3">
                      <span className="text-[48px] font-display font-bold text-[#17171c]">491</span>
                   </div>
                </LiquidCard>
                <LiquidCard className="p-8">
                   <h3 className="text-[14px] font-medium text-slate-400 mb-6 font-mono uppercase">Resources</h3>
                   <div className="flex items-baseline gap-3">
                      <span className="text-[48px] font-display font-bold text-[#17171c]">230</span>
                   </div>
                </LiquidCard>
             </div>

             <LiquidCard className="mb-12">
                <div className="p-6 border-b border-white/40">
                   <h3 className="text-[18px] font-semibold text-[#17171c]">Recent Activities</h3>
                </div>
                <div className="w-full overflow-x-auto p-2">
                   <table className="w-full text-left border-collapse">
                     <thead>
                       <tr>
                         <th className="py-4 px-6 text-[13px] font-mono text-slate-400 uppercase">ID</th>
                         <th className="py-4 px-6 text-[13px] font-mono text-slate-400 uppercase">Product</th>
                         <th className="py-4 px-6 text-[13px] font-mono text-slate-400 uppercase">Date</th>
                         <th className="py-4 px-6 text-[13px] font-mono text-slate-400 uppercase">Status</th>
                       </tr>
                     </thead>
                     <tbody className="text-[14px] font-medium text-[#212121]">
                       {[1, 2, 3].map(i => (
                         <tr key={i} className="hover:bg-white/30 transition-colors border-t border-white/20">
                            <td className="py-4 px-6">#1283{i}</td>
                            <td className="py-4 px-6 text-[#1863dc]">Pro Package V{i}</td>
                            <td className="py-4 px-6 font-mono text-[13px] text-slate-500">12-01-2026</td>
                            <td className="py-4 px-6">
                               <span className="px-3 py-1 bg-[#edfce9] text-[#003c33] text-[11px] font-mono rounded-full uppercase">DONE</span>
                            </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                </div>
             </LiquidCard>
          </div>
        )}

        {currentView === 'catalog' && (
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            <div className="col-span-12 lg:col-span-3">
              <div className="sticky top-32">
                <h2 className="text-[12px] font-mono font-medium text-[#ff7759] uppercase mb-6">Directory</h2>
                <div className="space-y-4">
                  {CATEGORIES.map(category => (
                    <div key={category.id}>
                      <button 
                        onClick={() => setExpandedCats(prev => ({ ...prev, [category.id]: !prev[category.id] }))}
                        className={`w-full text-left font-semibold text-[15px] cursor-pointer transition-colors ${expandedCats[category.id] ? 'text-[#17171c]' : 'text-slate-500 hover:text-[#1863dc]'}`}
                      >
                        {category.name}
                      </button>
                      {expandedCats[category.id] && (
                        <div className="mt-3 space-y-2 border-l border-white/50 pl-4 py-1">
                          {category.children.map(child => (
                            <button
                              key={child.id}
                              className="block w-full text-left text-[14px] text-slate-500 hover:text-[#1863dc] transition-colors"
                            >
                              {child.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-white/40">
                   <h2 className="text-[12px] font-mono font-medium text-slate-400 uppercase mb-6 flex items-center gap-2">
                      <Filter className="w-3 h-3" /> Filters
                   </h2>
                   
                   <div className="space-y-8">
                      <div>
                         <h3 className="text-[14px] font-semibold text-[#17171c] mb-4">Payload Range</h3>
                         <div className="space-y-3">
                            {['< 5 kg', '5 - 10 kg', '10 - 50 kg', '> 50 kg'].map(f => (
                              <label key={f} className="flex items-center gap-3 cursor-pointer group">
                                <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                                <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">{f}</span>
                              </label>
                            ))}
                         </div>
                      </div>
                      <div>
                         <h3 className="text-[14px] font-semibold text-[#17171c] mb-4">IP Rating</h3>
                         <div className="space-y-3">
                            {['IP54', 'IP65', 'IP67'].map(f => (
                              <label key={f} className="flex items-center gap-3 cursor-pointer group">
                                <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                                <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">{f}</span>
                              </label>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-9">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <h1 className="font-display text-[40px] font-bold text-[#17171c] m-0 leading-none tracking-tight">Devices & Models</h1>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search specifications..." 
                    className="pl-12 pr-4 py-3 bg-white/40 backdrop-blur-xl border border-white/60 rounded-full text-[14px] w-full md:w-72 focus:outline-none focus:border-[#1863dc] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_PRODUCTS.map(product => (
                  <LiquidCard key={product.id} className="flex flex-col h-full group hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-pointer" >
                    <div className="p-8 flex-1 flex flex-col" onClick={() => handleProductClick(product)}>
                      <div className="w-12 h-12 bg-white/50 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform">
                         <Box className="w-6 h-6 text-[#17171c]" />
                      </div>
                      <h3 className="font-display font-bold text-[24px] text-[#17171c] mb-2">{product.name}</h3>
                      <p className="font-mono text-[13px] text-slate-500 mb-6">{product.model}</p>
                      
                      <div className="space-y-3 mb-8 flex-1">
                        {product.specs.map((s, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[14px] pb-3 border-b border-white/40">
                            <span className="text-slate-500">{s.label}</span>
                            <span className="text-[#17171c] font-medium">{s.value}</span>
                          </div>
                        ))}
                      </div>
                      <PillButton variant="outline" className="w-full">View Details</PillButton>
                    </div>
                  </LiquidCard>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentView === 'detail' && selectedProduct && (
          <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16">
            {/* TOC Sidebar */}
            <div className="w-full lg:w-[240px] flex-shrink-0 order-2 lg:order-1">
              <div className="sticky top-32">
                <button 
                  onClick={() => setCurrentView('catalog')}
                  className="flex items-center gap-2 text-[14px] font-medium text-[#1863dc] hover:text-[#17171c] mb-12 transition-colors cursor-pointer bg-transparent border-none"
                >
                  <ArrowLeft className="w-4 h-4" /> Catalog
                </button>
                <h2 className="text-[12px] font-mono font-medium text-[#ff7759] uppercase mb-6">On this page</h2>
                <div className="flex flex-col gap-4">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'specs', label: 'Specifications' },
                    { id: 'downloads', label: 'Downloads & Resources' },
                    { id: 'faqs', label: 'FAQs & Support' },
                    { id: 'cases', label: 'Case Studies' },
                  ].map((tab) => (
                    <a 
                      key={tab.id}
                      href={`#${tab.id}`}
                      className="text-[14px] font-semibold text-slate-500 hover:text-[#1863dc] transition-colors"
                    >
                      {tab.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="flex-1 order-1 lg:order-2">
              <div id="overview" className="scroll-mt-32">
                <LiquidCard className="p-8 md:p-12 mb-12 border-none">
                   <div className="flex flex-col lg:flex-row gap-12">
                      <div className="w-full lg:w-1/3 aspect-square bg-white/50 rounded-3xl flex items-center justify-center relative shadow-inner">
                         <Box className="w-24 h-24 text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <h1 className="font-display text-[48px] font-bold text-[#17171c] mb-4 leading-tight tracking-tight">
                          {selectedProduct.name}
                        </h1>
                        <div className="font-mono text-[14px] text-slate-500 mb-6">
                           {selectedProduct.model}
                        </div>
                        <p className="text-[18px] text-[#212121] leading-relaxed mb-8">
                          {selectedProduct.overview}
                        </p>
                        <div className="flex gap-4">
                           <PillButton variant="primary">Get Quote</PillButton>
                           <PillButton variant="secondary">Documentation</PillButton>
                        </div>
                      </div>
                   </div>
                </LiquidCard>
              </div>

              <div id="specs" className="scroll-mt-32 mb-12">
                  <h3 className="text-[24px] font-display font-medium text-[#17171c] mb-6">Technical Specifications</h3>
                  <LiquidCard className="w-full">
                     <table className="w-full text-[15px] border-collapse">
                       <tbody>
                         {selectedProduct.specTable.map((row, idx) => (
                           <tr key={idx} className="border-b border-white/40 last:border-0 hover:bg-white/20 transition-colors">
                             <td className="py-4 px-8 text-slate-500 w-[40%]">{row.label}</td>
                             <td className="py-4 px-8 text-[#17171c] font-medium">{row.value}</td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                  </LiquidCard>
              </div>

              <div id="downloads" className="scroll-mt-32 mb-12">
                  <h3 className="text-[24px] font-display font-medium text-[#17171c] mb-6">Downloads & Resources</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {selectedProduct.downloads.map((file, idx) => (
                       <LiquidCard key={idx} className="p-6 cursor-pointer hover:bg-white/50 transition-colors group">
                          <div className="flex flex-col gap-4">
                             <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#ff7759] font-mono text-[12px] group-hover:scale-105 transition-transform">
                               {file.type.toUpperCase()}
                             </div>
                             <div>
                                <h4 className="font-medium text-[15px] text-[#17171c] mb-1">{file.name}</h4>
                                <span className="font-mono text-[12px] text-slate-400">{file.size}</span>
                             </div>
                          </div>
                       </LiquidCard>
                     ))}
                  </div>
              </div>

              <div id="faqs" className="scroll-mt-32 mb-12">
                 <h3 className="text-[24px] font-display font-medium text-[#17171c] mb-6">FAQs & Support</h3>
                 <div className="space-y-4">
                    {selectedProduct.faqs.map((faq, idx) => (
                      <LiquidCard key={idx} className="w-full transition-all duration-300">
                         <button 
                            onClick={() => setExpandedFaqs(prev => ({ ...prev, [idx]: !prev[idx] }))}
                            className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                         >
                            <span className="font-medium text-[16px] text-[#17171c]">{faq.q}</span>
                            <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedFaqs[idx] ? 'rotate-180' : ''}`} />
                         </button>
                         {expandedFaqs[idx] && (
                            <div className="px-8 pb-6 text-[15px] text-slate-600 leading-relaxed border-t border-white/20 pt-4 mt-2">
                               {faq.a}
                            </div>
                         )}
                      </LiquidCard>
                    ))}
                    {selectedProduct.faqs.length === 0 && (
                      <p className="text-slate-500 text-[15px]">No FAQs available for this product.</p>
                    )}
                 </div>
              </div>

              <div id="cases" className="scroll-mt-32">
                 <h3 className="text-[24px] font-display font-medium text-[#17171c] mb-6">Case Studies</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedProduct.cases.map((cs, idx) => (
                       <LiquidCard key={idx} className="p-8 hover:shadow-lg transition-shadow cursor-pointer group flex flex-col">
                          <div className="mb-6 h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#1863dc]">
                             <Briefcase className="w-6 h-6" />
                          </div>
                          <span className="text-[12px] font-mono font-semibold text-[#1863dc] mb-3">{cs.client}</span>
                          <h4 className="text-[20px] font-display font-semibold text-[#17171c] flex-1 leading-snug mb-6 group-hover:text-[#1863dc] transition-colors">{cs.title}</h4>
                          <span className="text-[14px] font-medium text-slate-400 flex items-center gap-2 group-hover:text-[#1863dc] transition-colors">
                             Read Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                       </LiquidCard>
                    ))}
                    {selectedProduct.cases.length === 0 && (
                      <p className="text-slate-500 text-[15px]">No case studies available for this product.</p>
                    )}
                 </div>
              </div>

            </div>
          </div>
        )}

        {currentView === 'downloads' && (
          <div className="max-w-[1280px] mx-auto">
            <h1 className="font-display text-[48px] font-bold text-[#17171c] mb-12 tracking-tight">Resource Center</h1>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
               <div className="w-full lg:w-[240px] space-y-8 sticky top-32 flex-shrink-0">
                  <h2 className="text-[12px] font-mono font-medium text-slate-400 uppercase mb-6 flex items-center gap-2">
                     <Filter className="w-3 h-3" /> Filters
                  </h2>
                  
                  <div>
                    <h3 className="font-semibold text-[14px] text-[#17171c] mb-4">Format</h3>
                    <div className="space-y-3 mb-8">
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">PDF Document</span>
                       </label>
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">ZIP Archive</span>
                       </label>
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">CAD Model</span>
                       </label>
                    </div>

                    <h3 className="font-semibold text-[14px] text-[#17171c] mb-4">Product Category</h3>
                    <div className="space-y-3">
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">Cobots</span>
                       </label>
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">AMR/AGV</span>
                       </label>
                       <label className="flex items-center gap-3 cursor-pointer group">
                         <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                         <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">Vision Systems</span>
                       </label>
                    </div>
                  </div>
               </div>
               
               <div className="flex-1 space-y-4">
                  {ALL_DOWNLOADS.map((file, idx) => (
                    <LiquidCard key={idx} className="p-6 flex items-center gap-6 cursor-pointer hover:bg-white/50 transition-all hover:-translate-y-1">
                       <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#1863dc]">
                          <FileText className="w-6 h-6" />
                       </div>
                       <div className="flex-1">
                          <h4 className="text-[16px] font-medium text-[#17171c] mb-1">{file.name}</h4>
                          <div className="flex gap-4 text-[13px] text-slate-500 font-mono">
                             <span className="text-[#ff7759]">{file.product}</span>
                             <span>{file.type.toUpperCase()}</span>
                             <span>{file.size}</span>
                          </div>
                       </div>
                       <button className="w-10 h-10 rounded-full border border-[#17171c] flex items-center justify-center text-[#17171c] hover:bg-[#17171c] hover:text-white transition-colors">
                          <Download className="w-4 h-4" />
                       </button>
                    </LiquidCard>
                  ))}
               </div>
            </div>
          </div>
        )}

        {currentView === 'cases' && (
          <div className="max-w-[1280px] mx-auto">
             <h1 className="font-display text-[48px] md:text-[60px] font-bold text-[#17171c] mb-12 tracking-tight">Case Studies</h1>
             
             <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
               <div className="w-full lg:w-[240px] space-y-8 sticky top-32 flex-shrink-0">
                  <h2 className="text-[12px] font-mono font-medium text-slate-400 uppercase mb-6 flex items-center gap-2">
                     <Filter className="w-3 h-3" /> Filters
                  </h2>
                  <div>
                    <h3 className="font-semibold text-[14px] text-[#17171c] mb-4">Industry</h3>
                    <div className="space-y-3 mb-8">
                       {['Semiconductor', 'Automotive', 'Consumer Electronics', 'Logistics', 'Packaging'].map(f => (
                         <label key={f} className="flex items-center gap-3 cursor-pointer group">
                           <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                           <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">{f}</span>
                         </label>
                       ))}
                    </div>
                    
                    <h3 className="font-semibold text-[14px] text-[#17171c] mb-4">Application</h3>
                    <div className="space-y-3">
                       {['Material Handling', 'Assembly', 'Inspection', 'Dispensing'].map(f => (
                         <label key={f} className="flex items-center gap-3 cursor-pointer group">
                           <div className="w-4 h-4 rounded-[4px] border border-slate-300 group-hover:border-[#17171c] transition-colors flex items-center justify-center bg-white/50"></div>
                           <span className="text-[14px] text-slate-600 group-hover:text-[#17171c] transition-colors">{f}</span>
                         </label>
                       ))}
                    </div>
                  </div>
               </div>

               <div className="flex-1">
                 <div className="flex mb-10">
                   <div className="relative w-full md:w-80">
                     <Search className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                     <input 
                       type="text" 
                       placeholder="Search case studies..." 
                       className="pl-12 pr-4 py-3.5 bg-white/40 backdrop-blur-xl border border-white/60 rounded-full text-[14px] w-full focus:outline-none focus:border-[#1863dc] transition-all shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                     />
                   </div>
                 </div>

                 <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                   {ALL_CASES.map((cs, idx) => (
                     <LiquidCard key={idx} className="overflow-hidden flex flex-col group cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300">
                        <div className="h-[240px] bg-white/30 flex justify-center items-center relative overflow-hidden">
                           <Box className="w-16 h-16 text-white mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
                           <div className="absolute inset-0 bg-gradient-to-tr from-[#1863dc]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                        <div className="p-8 bg-white/40 flex-1 flex flex-col border-t border-white/20">
                           <div className="inline-block px-3 py-1.5 rounded-full bg-white/60 text-[#17171c] font-mono text-[12px] font-semibold mb-6 self-start shadow-sm border border-white/60">
                              {cs.client}
                           </div>
                           <h3 className="font-display text-[24px] font-bold text-[#17171c] mb-6 inline-block flex-1 leading-snug">
                              {cs.title}
                           </h3>
                           <div className="flex justify-between items-center text-[#1863dc] font-medium text-[15px] pt-4 border-t border-white/40 group/link">
                              Read Full Study
                              <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                           </div>
                        </div>
                     </LiquidCard>
                   ))}
                 </div>
               </div>
             </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="w-full bg-[#17171c] text-slate-400 py-16 mt-20">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-[14px]">
           <div>
              <span className="font-display font-medium text-[20px] text-white">Synapse</span>
              <p className="mt-4 leading-relaxed">Enterprise AI Robotics & Asset Command Center.</p>
           </div>
           <div>
              <h4 className="text-white font-medium mb-4">Platform</h4>
              <div className="space-y-2 flex flex-col items-start">
                <a href="#" className="hover:text-white transition-colors">Catalog</a>
                <a href="#" className="hover:text-white transition-colors">Downloads</a>
                <a href="#" className="hover:text-white transition-colors">Support</a>
              </div>
           </div>
           <div className="md:col-span-2 flex flex-col items-start md:items-end w-full">
              <h4 className="text-[#ff7759] font-mono text-[12px] font-semibold uppercase mb-4 tracking-wider">AI Moves Fast</h4>
              <p className="text-white font-display text-[24px] mb-6 text-left md:text-right">Sign up to get latest engineering updates.</p>
              <div className="flex w-full md:w-auto relative">
                 <input type="email" placeholder="Email address" className="bg-transparent border-b border-slate-600 px-0 py-3 text-white focus:outline-none focus:border-white w-[240px]" />
                 <ArrowRight className="absolute right-0 top-[14px] w-5 h-5 text-white" />
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
}
