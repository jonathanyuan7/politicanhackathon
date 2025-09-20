'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

interface Member {
  id: string;
  firstName: string;
  lastName: string;
  chamber: string;
  state: string;
  district?: string;
  party: string;
  dwNominate?: number;
  committees: { Committee: { name: string } }[];
}

interface MemberProfile {
  id: string;
  firstName: string;
  lastName: string;
  chamber: string;
  state: string;
  district?: string;
  party: string;
  dwNominate?: number;
  committees: { Committee: { name: string } }[];
  // Additional profile data
  bio?: string;
  politicalBackground?: string;
  keyPositions?: string[];
  recentBills?: string[];
  votingRecord?: string[];
}

export default function MemberProfilePage() {
  const params = useParams();
  const memberId = params.id as string;
  
  const [member, setMember] = useState<MemberProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (memberId) {
      fetchMemberProfile(memberId);
    }
  }, [memberId]);

  const fetchMemberProfile = async (id: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/members/${id}`);
      if (!res.ok) throw new Error('Failed to fetch member');
      const data = await res.json();
      setMember(data.member);
    } catch (err) {
      console.error("Member profile error:", err);
      setError(err instanceof Error ? err.message : 'Failed to load member profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading member profile...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Member Not Found</h1>
            <p className="text-gray-600">{error || 'The requested member could not be found.'}</p>
          </div>
        </div>
      </div>
    );
  }

  const getPartyColor = (party: string) => {
    switch (party) {
      case 'D': return 'text-blue-700 bg-blue-100';
      case 'R': return 'text-red-700 bg-red-100';
      case 'I': return 'text-purple-700 bg-purple-100';
      default: return 'text-gray-700 bg-gray-100';
    }
  };

  const getPartyName = (party: string) => {
    switch (party) {
      case 'D': return 'Democratic';
      case 'R': return 'Republican';
      case 'I': return 'Independent';
      default: return party;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {member.firstName} {member.lastName}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${getPartyColor(member.party)}`}>
                  {getPartyName(member.party)}
                </span>
                <span className="text-lg text-gray-600">
                  {member.chamber === 'house' ? 'House' : 'Senate'} - {member.state}
                  {member.district && ` (District ${member.district})`}
                </span>
              </div>
              {member.dwNominate && (
                <div className="text-sm text-gray-600">
                  DW-NOMINATE Score: {member.dwNominate.toFixed(3)}
                  <span className="ml-2 text-xs text-gray-500">
                    ({member.dwNominate > 0 ? 'Conservative' : 'Liberal'})
                  </span>
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-2">Committees</div>
              <div className="space-y-1">
                {member.committees && member.committees.length > 0 ? (
                  member.committees.map((committee, index) => (
                    <div key={index} className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-900 font-medium">
                      {committee.Committee.name}
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-gray-500 italic">No committee assignments</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        {member.bio && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Biography</h2>
            <p className="text-gray-700 leading-relaxed">{member.bio}</p>
          </div>
        )}

        {/* Political Background */}
        {member.politicalBackground && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Political Background</h2>
            <p className="text-gray-700 leading-relaxed">{member.politicalBackground}</p>
          </div>
        )}

        {/* Key Positions */}
        {member.keyPositions && member.keyPositions.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Policy Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {member.keyPositions.map((position: string, index: number) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">{position}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Bills */}
        {member.recentBills && member.recentBills.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Bills & Legislation</h2>
            <div className="space-y-4">
              {member.recentBills.map((bill: string, index: number) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                  <h3 className="font-semibold text-gray-900 mb-1">{bill}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Voting Record */}
        {member.votingRecord && member.votingRecord.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Voting Record</h2>
            <div className="space-y-4">
              {member.votingRecord.map((vote: string, index: number) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{vote}</h3>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Resources */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Additional Resources</h2>
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              For more detailed information about {member.firstName} {member.lastName}'s voting record, 
              sponsored bills, and official statements, visit their profile on:
            </p>
            <a 
              href={`https://www.govtrack.us/congress/members/${member.id}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              View on GovTrack.us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
