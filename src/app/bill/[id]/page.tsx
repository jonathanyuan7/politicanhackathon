'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface Bill {
  id: string;
  congress: number;
  chamber: string;
  title: string;
  summary: string;
  status: string;
  sponsorId: string;
  introducedDate: string;
  lastAction: string;
  lastActionText: string;
  sourceUrl: string;
  propublicaUrl: string;
  currentStage: string;
  timeline: Array<{
    date: string;
    action: string;
    chamber: string;
  }>;
  votes: Array<{
    date: string;
    chamber: string;
    yeas: number;
    nays: number;
    result: string;
  }>;
  cosponsors: number;
  subjects: string[];
}

export default function BillPage() {
  const params = useParams();
  const [bill, setBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(true);
  const [askWhy, setAskWhy] = useState(false);
  const [whyResponse, setWhyResponse] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchBill(params.id as string);
    }
  }, [params.id]);

  const fetchBill = async (billId: string) => {
    try {
      const response = await fetch(`/api/bills/active`);
      const data = await response.json();
      if (data.bills) {
        const foundBill = data.bills.find((b: Bill) => b.id === billId);
        setBill(foundBill || null);
      }
    } catch (error) {
      console.error('Error fetching bill:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAskWhy = async () => {
    if (!bill) return;
    
    setAskWhy(true);
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Why was ${bill.title} ${bill.status}?`,
          k: 5
        })
      });
      const data = await response.json();
      setWhyResponse(JSON.stringify(data.snippets, null, 2));
    } catch (error) {
      console.error('Error asking why:', error);
      setWhyResponse('Error retrieving information.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading bill...</p>
        </div>
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Bill Not Found</h1>
          <p className="text-gray-600">The requested bill could not be found.</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    if (status.includes('Passed')) return 'bg-green-100 text-green-800';
    if (status.includes('Introduced')) return 'bg-blue-100 text-blue-800';
    if (status.includes('Committee')) return 'bg-yellow-100 text-yellow-800';
    if (status.includes('Failed')) return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{bill.chamber === 'house' ? '🏛️' : '🏛️'}</span>
              <h1 className="text-3xl font-bold text-gray-900">{bill.title}</h1>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <span>Congress {bill.congress}</span>
              <span>•</span>
              <span className="capitalize">{bill.chamber === 'house' ? 'House of Representatives' : 'Senate'}</span>
              <span>•</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(bill.status)}`}>
                {bill.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {bill.subjects.map((subject, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  {subject}
                </span>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Summary</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{bill.summary}</p>
          </div>

          {/* Key Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Current Stage</h3>
              <p className="text-gray-700">{bill.currentStage}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Cosponsors</h3>
              <p className="text-gray-700">{bill.cosponsors} members</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Introduced</h3>
              <p className="text-gray-700">{formatDate(bill.introducedDate)}</p>
            </div>
          </div>

          {/* External Links */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">External Sources</h2>
            <div className="flex gap-4">
              <a
                href={bill.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
              >
                View on Congress.gov
              </a>
              <a
                href={bill.propublicaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors"
              >
                View on ProPublica
              </a>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Legislative Timeline</h2>
              <button
                onClick={handleAskWhy}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Ask Why This Bill?
              </button>
            </div>
            
            <div className="space-y-6">
              {bill.timeline.map((action, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">{index + 1}</span>
                  </div>
                  <div className="flex-1 bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-lg font-medium text-gray-900">
                        {action.action}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDate(action.date)}
                      </span>
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                        {action.chamber === 'house' ? 'House' : 'Senate'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Votes */}
          {bill.votes.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Voting Record</h2>
              <div className="space-y-6">
                {bill.votes.map((vote, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        {vote.chamber === 'house' ? 'House' : 'Senate'} Vote
                      </h3>
                      <span className="text-sm text-gray-500">
                        {formatDate(vote.date)}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">{vote.yeas}</div>
                        <div className="text-sm text-gray-600">Yeas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600">{vote.nays}</div>
                        <div className="text-sm text-gray-600">Nays</div>
                      </div>
                      <div className="text-center">
                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                          vote.result === 'Passed' ? 'bg-green-100 text-green-800' :
                          vote.result === 'Failed' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {vote.result}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {askWhy && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Why Analysis</h3>
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {whyResponse}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
