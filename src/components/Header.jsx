import { useData } from '../context/Datacontext';
import { useDropdown } from '../context/DropdownContext';
import { FiUser, FiSearch } from "react-icons/fi";
import { SiXiaomi } from "react-icons/si";
import { RiHome7Fill } from "react-icons/ri";
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MobileDropdown from './MobileDropdown';
import WearablesDropdown from './WearablesDropdown';
import PocoDropdown from './PocoDropdown';
import SmartHomeDropdown from './SmartHomeDropdown';
import LifestyleDropdown from './LifestyleDropdown';
import UserDropdown from './UserDropdown';
import Loading from './Loading';

function Header() {
  const { products, loading } = useData();
  const { activeDropdown, setActiveDropdown } = useDropdown();
  const location = useLocation();
  const [pocoHover, setPocoHover] = useState(false);
  const [logoHover, setLogoHover] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-20 bg-white shadow-sm">
      <header className="pt-px bg-white dark:text-gray-800 border-b border-gray-200">
	<div className="container flex justify-between items-center h-16 mx-auto px-4">
		{/* Sol tərəf - Logo və əsas navigation */}
		<div className="flex items-center space-x-8">
			<Link to="/homepage" aria-label="Back to homepage" className="flex items-center relative overflow-hidden bg-[#FF6900] rounded-xl px-2 py-1.5"
				onMouseEnter={() => setLogoHover(true)}
				onMouseLeave={() => setLogoHover(false)}
			>
				{/* Xiaomi Icon */}
				<SiXiaomi 
					className={`w-5 h-5 text-white bg-orange-600 transition-all duration-300 ${
						logoHover ? 'transform translate-x-full opacity-0' : 'transform translate-x-0 opacity-100'
					}`}
				/>
				
				{/* Home Icon */}
				<RiHome7Fill 
					className={`w-5 h-5 text-white absolute left-2 transition-all duration-300 ${
						logoHover ? 'transform translate-x-0 opacity-100' : 'transform -translate-x-full opacity-0'
					}`}
				/>
			</Link>
			
			{/* Əsas kategoriyalar */}
			<nav 
				className="hidden lg:block relative"
				onMouseLeave={() => {
					setActiveDropdown(null);
					setPocoHover(false);
				}}
			>
				<ul className="flex items-center space-x-6">
					{!loading && products.map((category) => {
						
						const isMobile = category.title.toLowerCase() === 'mobile';
						// Wearables üçün dropdown
						const isWearables = category.title.toLowerCase() === 'wearables';
						// Smart Home üçün dropdown
						const isSmartHome = category.title.toLowerCase() === 'smart home';
						// Lifestyle üçün dropdown
						const isLifestyle = category.title.toLowerCase() === 'lifestyle';
						// Poco hover-də sarı background və daha qara yazı
						const isPoco = category.title.toLowerCase().includes('poco');
						
						// Active route check
						const isActive = (
							(isMobile && location.pathname === '/mobile') ||
							(isWearables && location.pathname === '/wearables') ||
							(isSmartHome && location.pathname === '/smart-home') ||
							(isLifestyle && location.pathname === '/lifestyle') ||
							(isPoco && location.pathname === '/poco')
						);
						
						return (
							<li key={category.id} className="relative  ">
								{isMobile ? (
									<Link 
										to="/mobile"
										className={`text-[17px] transition-all duration-200  pb-4 px-2 border-b-[3px] border-transparent ${
											// Active state və dropdown state
											(isActive || activeDropdown === 'mobile')
												? 'text-orange-600 !border-orange-600' 
												: 'hover:text-orange-600 hover:border-orange-600'
										}`}
										onMouseEnter={() => {
											setActiveDropdown('mobile');
										}}
									>
										{category.title}
									</Link>
								) : isWearables ? (
									<Link 
										to="/wearables"
										className={`text-[17px] transition-all duration-200  pb-4 px-2 border-b-[3px] border-transparent ${
											// Active state və dropdown state
											(isActive || activeDropdown === 'wearables')
												? 'text-orange-600 !border-orange-600' 
												: 'hover:text-orange-600 hover:border-orange-600'
										}`}
										onMouseEnter={() => {
											setActiveDropdown('wearables');
										}}
									>
										{category.title}
									</Link>
								) : isSmartHome ? (
									<Link 
										to="/smart-home"
										className={`text-[17px] transition-all duration-200  pb-4 px-2 border-b-[3px] border-transparent ${
											// Active state və dropdown state
											(isActive || activeDropdown === 'smarthome')
												? 'text-orange-600 !border-orange-600' 
												: 'hover:text-orange-600 hover:border-orange-600'
										}`}
										onMouseEnter={() => {
											setActiveDropdown('smarthome');
										}}
									>
										{category.title}
									</Link>
								) : (
									isPoco ? (
										<Link 
											to="/poco"
											className={`text-[17px] transition-all duration-200 pb-4 px-2  border-transparent ${
												isActive ? 'text-orange-600 !border-orange-600' : 'text-gray-700'
											}`}
											onMouseEnter={() => {
												setActiveDropdown('poco');
												setPocoHover(true);
											}}
										>
											{(pocoHover || isActive) ? (
												<img 
													src="/assets/dataimg/pocoNav.png" 
													alt="POCO" 
													className="w-13 h-auto object-contain align-baseline"
												/>
											) : category.title}
										</Link>
									) : isLifestyle ? (
										<Link 
											to="/lifestyle"
											className={`text-[17px] transition-all duration-200  pb-4 px-2 border-b-[3px] border-transparent ${
												// Active state və dropdown state
												(isActive || activeDropdown === 'lifestyle')
													? 'text-orange-600 !border-orange-600' 
													: 'hover:text-orange-600 hover:border-orange-600'
											}`}
											onMouseEnter={() => {
												setActiveDropdown('lifestyle');
											}}
										>
											{category.title}
										</Link>
									) : (
										<a 
											rel="noopener noreferrer" 
											href="#" 
											className="text-[17px] transition-all duration-200  pb-4 px-2 border-b-[3px] border-transparent text-gray-700 hover:text-orange-600 hover:border-orange-600"
											onMouseEnter={() => {
												setActiveDropdown(null);
											}}
										>
											{category.title}
										</a>
									)
								)}
								
								{/* Mobile Dropdown */}
								{isMobile && (
									<MobileDropdown 
										isOpen={activeDropdown === 'mobile'}
										onClose={() => setActiveDropdown(null)}
									/>
								)}
								
								{/* Wearables Dropdown */}
								{isWearables && (
									<WearablesDropdown 
										isOpen={activeDropdown === 'wearables'}
										onClose={() => setActiveDropdown(null)}
									/>
								)}
								
								{/* Smart Home Dropdown */}
								{isSmartHome && (
									<SmartHomeDropdown 
										isOpen={activeDropdown === 'smarthome'}
										onClose={() => setActiveDropdown(null)}
									/>
								)}
								
								{/* Lifestyle Dropdown */}
								{isLifestyle && (
									<LifestyleDropdown 
										isOpen={activeDropdown === 'lifestyle'}
										onClose={() => setActiveDropdown(null)}
									/>
								)}
								
								{/* Poco Dropdown */}
								{isPoco && (
									<PocoDropdown 
										isOpen={activeDropdown === 'poco'}
										onClose={() => setActiveDropdown(null)}
									/>
								)}
							</li>
						);
					})}
					{loading && (
						<Loading/>
					)}
				</ul>
			</nav>
		</div>
		
		{/* Sağ tərəf - İkincili navigation və actionlar */}
		<div className="hidden lg:flex items-center space-x-16">
			<nav>
				<ul className="flex items-center space-x-6">
					<li>
						<a href="#" className="text-base text-gray-600  hover:text-shadow-orange-600 hover:text-orange-600 transition-colors duration-200 pb-4 px-2 border-b-[3px] border-transparent hover:border-orange-600">
							Discover
						</a>
					</li>
					<li>
						<Link 
							to="/support" 
							className={`text-base pb-4 px-2 border-b-[3px] border-transparent transition-colors duration-200 ${
								location.pathname === '/support'
									? 'text-orange-600 !border-orange-600'
									: 'text-gray-600 hover:text-orange-600 hover:border-orange-600'
							}`}
						>
							Support
						</Link>
					</li>
					<li>
						<a href="#" className="text-base text-gray-600 hover:text-shadow-orange-600 hover:text-orange-600 transition-colors duration-200 pb-4 px-2 border-b-[3px] border-transparent hover:border-orange-600">
							Community
						</a>
					</li>
				</ul>
			</nav>
			
			{/* Action buttons */}
			<div className="flex items-center space-x-3">
				<button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors duration-200">
					<FiSearch className="w-5 h-5" />
				</button>
				<div 
					className="relative"
					onMouseEnter={() => setUserDropdownOpen(true)}
					onMouseLeave={() => setUserDropdownOpen(false)}
				>
					<button 
						className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors duration-200"
					>
						<FiUser className="w-5 h-5" />
					</button>
					<UserDropdown 
						isOpen={userDropdownOpen}
						onClose={() => setUserDropdownOpen(false)}
					/>
				</div>
			</div>
		</div>
		
		{/* Mobile menu button */}
		<button className="p-2 lg:hidden text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors duration-200">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
			</svg>
		</button>
	</div>
      </header>
	  
    </div>
  )
}

export default Header