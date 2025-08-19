import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = () => {
  const [currentRevenue, setCurrentRevenue] = useState(100);
  const [projectionYears, setProjectionYears] = useState(10);
  const [acquisitions, setAcquisitions] = useState([
    { year: 2, revenueAdd: 20, description: 'Strategic acquisition' },
    { year: 4, revenueAdd: 35, description: 'Market expansion' }
  ]);

  const addAcquisition = () => {
    setAcquisitions([...acquisitions, { year: 1, revenueAdd: 0, description: '' }]);
  };

  const updateAcquisition = (index: number, field: keyof typeof acquisitions[0], value: string | number) => {
    const updated = [...acquisitions];
    updated[index][field] = field === 'year' || field === 'revenueAdd' ? Number(value) : value;
    setAcquisitions(updated);
  };

  const removeAcquisition = (index: number) => {
    setAcquisitions(acquisitions.filter((_, i) => i !== index));
  };

  const projectionData = useMemo(() => {
    const data = [];
    const years = Math.max(projectionYears, 12);
    
    for (let year = 0; year <= years; year++) {
      const organic10 = currentRevenue * Math.pow(1.10, year);
      const organic15 = currentRevenue * Math.pow(1.15, year);
      
      // Calculate acquisitions impact
      let acquisitionBoost = 0;
      acquisitions.forEach(acq => {
        if (year >= acq.year) {
          // Acquisition revenue grows at same rate from year of acquisition
          const yearsFromAcquisition = year - acq.year;
          acquisitionBoost += acq.revenueAdd * Math.pow(1.10, yearsFromAcquisition);
        }
      });

      const withAcquisitions10 = organic10 + acquisitionBoost;
      
      data.push({
        year: year === 0 ? 'Current' : `Year ${year}`,
        yearNum: year,
        organic10: Math.round(organic10 * 10) / 10,
        organic15: Math.round(organic15 * 10) / 10,
        withAcquisitions: Math.round(withAcquisitions10 * 10) / 10,
        acquisitionBoost: Math.round(acquisitionBoost * 10) / 10
      });
    }
    
    return data;
  }, [currentRevenue, projectionYears, acquisitions]);

  const keyMetrics = useMemo(() => {
    const year5 = projectionData[5];
    const year10 = projectionData[10];
    const year12 = projectionData[12];
    
    const ebitdaMargin = 0.12; // 12% EBITDA margin
    const organicMultiple = 6; // 6x multiple for organic growth
    const acquisitionMultiple = 12; // 12x multiple for acquisition scenario
    
    return {
      year5: {
        organic10: year5?.organic10 || 0,
        organic15: year5?.organic15 || 0,
        withAcquisitions: year5?.withAcquisitions || 0,
        organicEbitda10: (year5?.organic10 || 0) * ebitdaMargin,
        organicEbitda15: (year5?.organic15 || 0) * ebitdaMargin,
        acquisitionEbitda: (year5?.withAcquisitions || 0) * ebitdaMargin,
        organicValuation10: (year5?.organic10 || 0) * ebitdaMargin * organicMultiple,
        organicValuation15: (year5?.organic15 || 0) * ebitdaMargin * organicMultiple,
        acquisitionValuation: (year5?.withAcquisitions || 0) * ebitdaMargin * acquisitionMultiple
      },
      year10: {
        organic10: year10?.organic10 || 0,
        organic15: year10?.organic15 || 0,
        withAcquisitions: year10?.withAcquisitions || 0,
        organicEbitda10: (year10?.organic10 || 0) * ebitdaMargin,
        organicEbitda15: (year10?.organic15 || 0) * ebitdaMargin,
        acquisitionEbitda: (year10?.withAcquisitions || 0) * ebitdaMargin,
        organicValuation10: (year10?.organic10 || 0) * ebitdaMargin * organicMultiple,
        organicValuation15: (year10?.organic15 || 0) * ebitdaMargin * organicMultiple,
        acquisitionValuation: (year10?.withAcquisitions || 0) * ebitdaMargin * acquisitionMultiple
      },
      year12: {
        organic10: year12?.organic10 || 0,
        organic15: year12?.organic15 || 0,
        withAcquisitions: year12?.withAcquisitions || 0,
        organicEbitda10: (year12?.organic10 || 0) * ebitdaMargin,
        organicEbitda15: (year12?.organic15 || 0) * ebitdaMargin,
        acquisitionEbitda: (year12?.withAcquisitions || 0) * ebitdaMargin,
        organicValuation10: (year12?.organic10 || 0) * ebitdaMargin * organicMultiple,
        organicValuation15: (year12?.organic15 || 0) * ebitdaMargin * organicMultiple,
        acquisitionValuation: (year12?.withAcquisitions || 0) * ebitdaMargin * acquisitionMultiple
      }
    };
  }, [projectionData]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    }).format(value * 1000000);
  };

  const formatCurrencyTable = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value * 1000000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="animate-slide-up">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                <i className="fas fa-chart-line text-blue-600 mr-3"></i>
                Financial Growth Model
              </h1>
              <p className="text-gray-600">Cebron Group - Investment Banking Projection Tool</p>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                data-testid="button-export-report"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                <i className="fas fa-download mr-2"></i>Export Report
              </button>
              <button 
                data-testid="button-settings"
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors duration-200">
                <i className="fas fa-cog mr-2"></i>Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Base Parameters and Key Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Base Parameters */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-md metric-card border border-blue-200 hover:transform hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex items-center mb-4">
              <i className="fas fa-sliders-h text-blue-600 text-xl mr-3"></i>
              <h2 className="text-xl font-semibold text-gray-900">Base Parameters</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Current Annual Revenue ($M)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500 font-medium">$</span>
                  <input
                    data-testid="input-current-revenue"
                    type="number"
                    value={currentRevenue}
                    onChange={(e) => setCurrentRevenue(Number(e.target.value))}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    placeholder="100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Projection Period (Years)
                </label>
                <select
                  data-testid="select-projection-years"
                  value={projectionYears}
                  onChange={(e) => setProjectionYears(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200">
                  <option value={5}>5 Years</option>
                  <option value={10}>10 Years</option>
                  <option value={12}>12 Years</option>
                  <option value={15}>15 Years</option>
                </select>
              </div>
            </div>
          </div>

          {/* Key Milestones */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md metric-card border border-green-200 hover:transform hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex items-center mb-4">
              <i className="fas fa-flag-checkered text-green-600 text-xl mr-3"></i>
              <h2 className="text-xl font-semibold text-gray-900">Key Milestones - Revenue</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-green-200">
                <span className="font-medium text-gray-700">5-Year (10% CAGR):</span>
                <span className="font-bold text-green-700 text-lg" data-testid="text-year5-organic10">{formatCurrency(keyMetrics.year5.organic10)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-200">
                <span className="font-medium text-gray-700">5-Year (15% CAGR):</span>
                <span className="font-bold text-green-700 text-lg" data-testid="text-year5-organic15">{formatCurrency(keyMetrics.year5.organic15)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-200">
                <span className="font-medium text-gray-700">10-Year (10% CAGR):</span>
                <span className="font-bold text-blue-700 text-lg" data-testid="text-year10-organic10">{formatCurrency(keyMetrics.year10.organic10)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-200">
                <span className="font-medium text-gray-700">10-Year (15% CAGR):</span>
                <span className="font-bold text-blue-700 text-lg" data-testid="text-year10-organic15">{formatCurrency(keyMetrics.year10.organic15)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium text-gray-700">With Acquisitions:</span>
                <span className="font-bold text-purple-700 text-lg" data-testid="text-year10-acquisitions">{formatCurrency(keyMetrics.year10.withAcquisitions)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* EBITDA and Valuation Projections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* EBITDA Projections */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl shadow-md metric-card border border-orange-200 hover:transform hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex items-center mb-4">
              <i className="fas fa-calculator text-orange-600 text-xl mr-3"></i>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Organic Growth - EBITDA Projects</h2>
                <p className="text-xs text-gray-500 mt-1">*based on a 12% EBITDA Margin</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <i className="fas fa-calendar-alt text-orange-500 mr-2"></i>
                  5-Year EBITDA
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">10% CAGR:</span>
                    <span className="font-bold text-gray-800" data-testid="text-ebitda-year5-organic10">{formatCurrency(keyMetrics.year5.organicEbitda10)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">15% CAGR:</span>
                    <span className="font-bold text-gray-800" data-testid="text-ebitda-year5-organic15">{formatCurrency(keyMetrics.year5.organicEbitda15)}</span>
                  </div>

                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <i className="fas fa-calendar-alt text-orange-500 mr-2"></i>
                  10-Year EBITDA
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">10% CAGR:</span>
                    <span className="font-bold text-gray-800" data-testid="text-ebitda-year10-organic10">{formatCurrency(keyMetrics.year10.organicEbitda10)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">15% CAGR:</span>
                    <span className="font-bold text-gray-800" data-testid="text-ebitda-year10-organic15">{formatCurrency(keyMetrics.year10.organicEbitda15)}</span>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Valuations */}
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl shadow-md metric-card border border-indigo-200 hover:transform hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex items-center mb-4">
              <i className="fas fa-coins text-indigo-600 text-xl mr-3"></i>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Enterprise Valuations</h2>
                <p className="text-xs text-gray-500 mt-1">*Organic growth valuations based on 6x EBITDA standard market valuation; Strategic growth valuations based on 12x EBITDA institutional market valuation</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-lg border border-indigo-200">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <i className="fas fa-trophy text-indigo-500 mr-2"></i>
                  5-Year Valuations
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">10% CAGR (6x):</span>
                    <span className="font-bold text-gray-800" data-testid="text-valuation-year5-organic10">{formatCurrency(keyMetrics.year5.organicValuation10)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">15% CAGR (6x):</span>
                    <span className="font-bold text-gray-800" data-testid="text-valuation-year5-organic15">{formatCurrency(keyMetrics.year5.organicValuation15)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">With Acquisitions (12x):</span>
                    <span className="font-bold text-purple-700" data-testid="text-valuation-year5-acquisitions">{formatCurrency(keyMetrics.year5.acquisitionValuation)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-indigo-200">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <i className="fas fa-trophy text-indigo-500 mr-2"></i>
                  10-Year Valuations
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">10% CAGR (6x):</span>
                    <span className="font-bold text-gray-800" data-testid="text-valuation-year10-organic10">{formatCurrency(keyMetrics.year10.organicValuation10)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">15% CAGR (6x):</span>
                    <span className="font-bold text-gray-800" data-testid="text-valuation-year10-organic15">{formatCurrency(keyMetrics.year10.organicValuation15)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">With Acquisitions (12x):</span>
                    <span className="font-bold text-purple-700" data-testid="text-valuation-year10-acquisitions">{formatCurrency(keyMetrics.year10.acquisitionValuation)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Acquisition Modeling Section */}
        <div className="mb-8 bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-md border border-purple-200">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <i className="fas fa-handshake text-purple-600 text-xl mr-3"></i>
              <h2 className="text-xl font-semibold text-gray-900">Acquisition Modeling</h2>
            </div>
            <button
              data-testid="button-add-acquisition"
              onClick={addAcquisition}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors duration-200 flex items-center">
              <i className="fas fa-plus mr-2"></i>Add Acquisition
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {acquisitions.map((acq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-purple-200 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-gray-800 flex items-center">
                    <i className="fas fa-building text-purple-500 mr-2"></i>
                    Acquisition #{index + 1}
                  </h3>
                  <button
                    data-testid={`button-remove-acquisition-${index}`}
                    onClick={() => removeAcquisition(index)}
                    className="text-red-500 hover:text-red-700 transition-colors">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Acquisition Year
                    </label>
                    <input
                      data-testid={`input-acquisition-year-${index}`}
                      type="number"
                      min="1"
                      max="15"
                      value={acq.year}
                      onChange={(e) => updateAcquisition(index, 'year', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Revenue Add ($M)
                    </label>
                    <input
                      data-testid={`input-acquisition-revenue-${index}`}
                      type="number"
                      min="0"
                      value={acq.revenueAdd}
                      onChange={(e) => updateAcquisition(index, 'revenueAdd', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <input
                      data-testid={`input-acquisition-description-${index}`}
                      type="text"
                      value={acq.description}
                      onChange={(e) => updateAcquisition(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                      placeholder="Describe the acquisition..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 chart-container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <i className="fas fa-chart-line text-blue-600 mr-3"></i>
                Revenue Projections
              </h2>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">10% CAGR</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">15% CAGR</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">With Acquisitions</span>
                </div>
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={projectionData.slice(0, projectionYears + 1)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(value) => `$${value}M`} />
                <Tooltip formatter={(value) => [`$${value}M`, '']} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="organic10" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  name="10% CAGR (Organic)" 
                />
                <Line 
                  type="monotone" 
                  dataKey="organic15" 
                  stroke="#dc2626" 
                  strokeWidth={3}
                  name="15% CAGR (Organic)" 
                />
                <Line 
                  type="monotone" 
                  dataKey="withAcquisitions" 
                  stroke="#7c3aed" 
                  strokeWidth={3}
                  name="10% CAGR + Acquisitions" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Acquisition Impact Chart */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 chart-container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <i className="fas fa-chart-bar text-indigo-600 mr-3"></i>
                Acquisition Impact Analysis
              </h2>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">Organic</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-gray-600">Acquisition Boost</span>
                </div>
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={projectionData.slice(0, projectionYears + 1)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(value) => `$${value}M`} />
                <Tooltip formatter={(value) => [`$${value}M`, '']} />
                <Legend />
                <Bar dataKey="organic10" fill="#3b82f6" name="Organic Growth" />
                <Bar dataKey="acquisitionBoost" fill="#8b5cf6" name="Acquisition Boost" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Table */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <i className="fas fa-table text-gray-600 mr-3"></i>
              Comprehensive Financial Projections
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold text-gray-700">Period</th>
                  <th className="text-right py-3 px-6 font-semibold text-blue-700">Organic 10%</th>
                  <th className="text-right py-3 px-6 font-semibold text-purple-700">Organic 15%</th>
                  <th className="text-center py-3 px-6 font-semibold text-green-700">
                    Strategic Growth<br/>Strategy
                  </th>

                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {projectionData.slice(0, Math.min(projectionYears + 1, 13)).map((row, index) => (
                  <tr key={index} className={`hover:bg-gray-50 transition-colors duration-150 ${index === 0 ? 'bg-blue-50' : ''}`}>
                    <td className="py-3 px-6 font-medium text-gray-900" data-testid={`text-table-year-${index}`}>{row.year}</td>
                    <td className="py-3 px-6 text-right font-semibold text-blue-700" data-testid={`text-table-organic10-${index}`}>{formatCurrencyTable(row.organic10)}</td>
                    <td className="py-3 px-6 text-right font-semibold text-purple-700" data-testid={`text-table-organic15-${index}`}>{formatCurrencyTable(row.organic15)}</td>
                    <td className="py-3 px-6 text-center font-semibold text-green-700" data-testid={`text-table-acquisitions-${index}`}>{formatCurrencyTable(row.withAcquisitions)}</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p className="mb-2">Financial Growth Model - Cebron Group - Investment Banking Projection Tool</p>
          <p>Built with React, Recharts, and Tailwind CSS</p>
          <div className="mt-4 flex justify-center space-x-6">
            <span className="flex items-center">
              <i className="fas fa-info-circle mr-2"></i>
              EBITDA Margin: 12%
            </span>
            <span className="flex items-center">
              <i className="fas fa-calculator mr-2"></i>
              Organic Multiple: 6x
            </span>
            <span className="flex items-center">
              <i className="fas fa-handshake mr-2"></i>
              Acquisition Multiple: 12x
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
