



import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';



const companyData = [
  // IT & Technology
  { name: 'Microsoft', domain: 'microsoft.com', type: 'IT' },
  { name: 'Infosys', domain: 'infosys.com', type: 'IT' },
  { name: 'IBM', domain: 'ibm.com', type: 'IT' },
  { name: 'HashedIn', domain: 'hashedin.com', type: 'IT' },
  { name: 'TCS (Tata Consultancy Services)', domain: 'tcs.com', type: 'IT' },
  { name: 'Cognizant', domain: 'cognizant.com', type: 'IT' },
  { name: 'Tech Mahindra', domain: 'techmahindra.com', type: 'IT' },
  { name: 'Ericsson', domain: 'ericsson.com', type: 'Telecom' },
  { name: 'HCL', domain: 'hcltech.com', type: 'IT' },
  { name: 'Wipro', domain: 'wipro.com', type: 'IT' },
  { name: 'Berger', domain: 'bergerpaints.com', type: 'Manufacturing' },
  { name: 'Bosch', domain: 'bosch.com', type: 'Automotive' },
  { name: 'SAP', domain: 'sap.com', type: 'Enterprise Software' },
  { name: 'Pepsico', domain: 'pepsico.com', type: 'FMCG' },
  { name: 'Accolite Digital', domain: 'accolite.com', type: 'IT' },
  { name: 'Alembic', domain: 'alembicpharma.com', type: 'Pharmaceutical' },
  { name: 'Axis Bank', domain: 'axisbank.com', type: 'Banking' },
  { name: 'AU Small Finance Bank', domain: 'aubank.in', type: 'Banking' },
  { name: 'CCAELIUS', domain: 'ccaelius.com', type: 'Legal Tech' },
  { name: 'Capgemini', domain: 'capgemini.com', type: 'Consulting' },
  { name: 'eClerx', domain: 'eclerx.com', type: 'BPO' },
  { name: 'Sutherland', domain: 'sutherlandglobal.com', type: 'BPO' },
  { name: 'Informatica', domain: 'informatica.com', type: 'Data Management' },
  { name: 'KPIT', domain: 'kpit.com', type: 'IT' },
  { name: 'Hexaware', domain: 'hexaware.com', type: 'IT' },
  { name: 'ICICI Bank', domain: 'icicibank.com', type: 'Banking' },
  { name: 'IntelliPaat', domain: 'intellipaat.com', type: 'EdTech' },
  { name: 'EPAM', domain: 'epam.com', type: 'IT' },
  { name: 'KPoint', domain: 'kpoint.com', type: 'Video Tech' },
  { name: 'Innovaccer', domain: 'innovaccer.com', type: 'Health Tech' },
  { name: 'Infogain', domain: 'infogain.com', type: 'IT' },
  { name: 'LeadSquared', domain: 'leadsquared.com', type: 'Marketing Tech' },
  { name: 'IMS', domain: 'imsindia.com', type: 'Education' },
  { name: 'Keka', domain: 'keka.com', type: 'HR Tech' },
  { name: 'Mphasis', domain: 'mphasis.com', type: 'IT' },
  { name: 'GS Lab', domain: 'gslab.com', type: 'R&D' },
  { name: 'GlobalLogic', domain: 'globallogic.com', type: 'IT' },
  { name: 'Intellicus', domain: 'intellicus.com', type: 'Analytics' },
  { name: 'Lumen', domain: 'lumen.com', type: 'Telecom' },
  { name: 'Medly', domain: 'medly.com', type: 'Healthcare' },
  { name: 'Crowe Horwath', domain: 'crowe.com', type: 'Consulting' },
  { name: 'Daffodil', domain: 'daffodilsw.com', type: 'IT' },
  { name: 'HDFC', domain: 'hdfc.com', type: 'Banking' },
  { name: 'TIAA', domain: 'tiaa.org', type: 'Finance' },
  { name: 'EPAY', domain: 'epaysystems.com', type: 'FinTech' },
  { name: 'InnoData', domain: 'innodat.com', type: 'Data Solutions' },
  { name: 'Vivo', domain: 'vivo.com', type: 'Electronics' },
  { name: 'Artech', domain: 'artech.com', type: 'Staffing' },
  { name: 'HDFC Bank', domain: 'hdfcbank.com', type: 'Banking' },
  { name: 'Airtel', domain: 'airtel.in', type: 'Telecom' },
  { name: 'Mankind', domain: 'mankindpharma.com', type: 'Pharmaceutical' },
  { name: 'Recruit Benchiser', domain: 'recruiter.com', type: 'HR Tech' },
  { name: 'Tirupati Medicare', domain: 'tirupatimed.com', type: 'Healthcare' },
  { name: 'VIBCARE', domain: 'vibcare.com', type: 'Healthcare' },
  { name: 'Abryl', domain: 'abryl.com', type: 'Healthcare' },
  { name: 'Care Health Insurance', domain: 'careinsurance.com', type: 'Insurance' },
  { name: 'BITCS', domain: 'bitcs.com', type: 'IT' },
  { name: 'BLK-Max', domain: 'blkhospital.com', type: 'Healthcare' },
  { name: 'APCER', domain: 'apcerls.com', type: 'Healthcare' },
  { name: 'Collabera', domain: 'collabera.com', type: 'Staffing' },
  { name: 'Samsung', domain: 'samsung.com', type: 'Electronics' },
  { name: 'Fortis Hospitals', domain: 'fortishealthcare.com', type: 'Healthcare' },
  { name: 'Hyatt Regency', domain: 'hyatt.com', type: 'Hospitality' },
  { name: 'Trident', domain: 'tridenthotels.com', type: 'Hospitality' },
  { name: 'Marriott', domain: 'marriott.com', type: 'Hospitality' },
  { name: 'The Leela', domain: 'theleela.com', type: 'Hospitality' },
  { name: 'The Indian Company', domain: 'ticl.com', type: 'Manufacturing' },
  { name: 'LG Soft India', domain: 'lgsoftindia.com', type: 'IT' },
  { name: 'Lowe’s', domain: 'lowes.com', type: 'Retail' },
  { name: 'VI (Vodafone Idea)', domain: 'vi.in', type: 'Telecom' },
  { name: 'Learning Routes', domain: 'learningroutes.in', type: 'EdTech' },
  { name: 'Hanu', domain: 'hanu.com', type: 'IT' },
  { name: 'Mthree', domain: 'mthree.com', type: 'EdTech' },
  { name: 'Bebo', domain: 'bebo.com', type: 'Social Media' },
  { name: 'ADP', domain: 'adp.com', type: 'HR Solutions' },
  { name: 'Genpact', domain: 'genpact.com', type: 'BPO' },
  { name: 'Philips', domain: 'philips.com', type: 'Electronics' },
  { name: 'Macleods', domain: 'macleodspharma.com', type: 'Pharmaceutical' },
  { name: 'Everest', domain: 'everestind.com', type: 'FMCG' },
  { name: 'DXC Technology', domain: 'dxc.com', type: 'IT' },
  { name: 'Nagarro', domain: 'nagarro.com', type: 'IT' },
  { name: 'Hettich', domain: 'hettich.com', type: 'Manufacturing' },
  { name: 'TrueBlue', domain: 'trueblue.com', type: 'Staffing' },
  { name: 'CDK Global', domain: 'cdkglobal.com', type: 'Automotive Tech' },
  { name: 'Edifecs', domain: 'edifecs.com', type: 'Healthcare IT' },
  { name: 'NTT Data', domain: 'nttdata.com', type: 'IT' },
  { name: 'WNS', domain: 'wns.com', type: 'BPO' },
  { name: 'Allstate', domain: 'allstate.com', type: 'Insurance' },
  { name: 'Fiserv', domain: 'fiserv.com', type: 'FinTech' },
  { name: 'Meomarta', domain: 'meomarta.com', type: 'IT' },
  { name: 'Cloud Thing', domain: 'cloudthing.com', type: 'Cloud Services' },
  { name: 'Lybrate', domain: 'lybrate.com', type: 'Healthcare' },
  { name: 'Net Solutions', domain: 'netsolutions.com', type: 'IT' },
  { name: 'Celebal Technologies', domain: 'celebaltech.com', type: 'IT' },
  { name: 'Tata Advanced Systems', domain: 'tataadvancedsystems.com', type: 'Aerospace' },
  { name: 'Mindtree', domain: 'mindtree.com', type: 'IT' },
  { name: 'GreenPure', domain: 'greenpure.com', type: 'Environmental' },
  { name: 'Zydus', domain: 'zyduslife.com', type: 'Pharmaceutical' },
  { name: 'Signify', domain: 'signify.com', type: 'Lighting' },
  { name: 'Ecolab', domain: 'ecolab.com', type: 'Cleaning Solutions' },
  { name: 'Advantage', domain: 'advantage.com', type: 'Consulting' }
];

const companyTypes = [
  'All', 'IT', 'Banking', 'Healthcare', 'Pharmaceutical', 
  'Telecom', 'Electronics', 'Retail', 'FMCG', 'Enterprise Software',
  'Automotive', 'Hospitality', 'BPO', 'HR Tech', 'Staffing', 
  'Data Management', 'EdTech', 'Marketing Tech', 'Education', 'R&D',
  'Analytics', 'Finance', 'FinTech', 'Insurance', 'Manufacturing',
  'Social Media', 'Environmental', 'Aerospace', 'Cloud Services',
  'Legal Tech', 'Video Tech', 'Health Tech', 'Lighting', 'Cleaning Solutions'
];


function CompanyList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const navigate = useNavigate();

  const filteredCompanies = companyData.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || company.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleCompanyClick = (company) => {
    navigate('/company-visits', { state: { company } });
  };

  const getLogoUrl = (domain) => {
    const sources = [
      `https://logo.clearbit.com/${domain}?size=128`,
      `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
      'https://via.placeholder.com/128/cccccc/ffffff?text=Logo+NA'
    ];
    return sources;
  };

  const handleImageError = (e, sources) => {
    const currentSrc = e.target.src;
    const currentIndex = sources.indexOf(currentSrc);
    
    if (currentIndex < sources.length - 1) {
      e.target.src = sources[currentIndex + 1];
    } else {
      e.target.style.opacity = '0.5';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Campus Recruitment Partners
          </h1>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            🏠 Return Home
          </Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8 space-y-4"
        >
          <div className="relative max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 border-0 rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 text-lg placeholder-gray-400"
            />
            <svg 
              className="absolute right-4 top-4 h-6 w-6 text-gray-400"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {companyTypes.map(type => (
              <motion.button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedType === type 
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 shadow-md hover:shadow-lg hover:bg-blue-50'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {type}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {filteredCompanies.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {filteredCompanies.map((company, index) => {
              const sources = getLogoUrl(company.domain);
              return (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl cursor-pointer group"
                  whileHover={{ y: -5 }}
                  onClick={() => handleCompanyClick(company)}
                >
                  <div className="p-6 flex items-center space-x-4">
                    <div className="flex-shrink-0 bg-gray-100 p-3 rounded-lg w-16 h-16 flex items-center justify-center">
                      <img
                        src={sources[0]}
                        alt={`${company.name} Logo`}
                        className="w-full h-full object-contain"
                        loading="lazy"
                        onError={(e) => handleImageError(e, sources)}
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {company.name}
                      </h3>
                      <span className="text-sm text-blue-600 font-medium">{company.type}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-gray-500 text-xl mb-4">
              🧐 No companies found matching your criteria
            </div>
            <button
              onClick={() => { setSearchTerm(''); setSelectedType('All'); }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default CompanyList;