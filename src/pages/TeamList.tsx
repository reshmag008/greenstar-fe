import React, { useEffect, useState } from 'react';



import { Users } from "lucide-react";
import TeamService from '@/service/TeamService';

const TeamList: React.FC = () => {

    const [allTeams, setAllTeams] = useState<any>([])
const [isLoading, setIsLoading] = useState(true);
    useEffect(()=>{
        GetAllTeams();
    },[])

    const GetAllTeams = () =>{
        TeamService().getAllTeams().then((response:any)=>{
            setAllTeams(response?.data)
            setIsLoading(false)
        })
    }

    const getTeamPlayers = (team:any) =>{

    }







  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="gradient-hero shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Teams
            </h1>
            <p className="text-white/80 mt-2">
              Registered Teams
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 text-white">
            <Users size={30} />
            <span className="text-2xl font-bold">
              {allTeams.length}
            </span>
          </div>
        </div>
      </div>

      {/* Team Cards */}
      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {allTeams.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group"
            >
              {/* Card Header */}
              <div className="gradient-hero h-2"></div>

              {/* Logo */}
              <div className="flex justify-center mt-6">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
                  <img
                  src={`https://storage.googleapis.com/rajas_pl/${team.team_logo}`}
                    alt={team.team_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>
              </div>

              {/* Name */}
              <div className="p-5 text-center">
                <h2 className="text-lg font-bold text-gray-800">
                  {team.team_name}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Team #{team.id}
                </p>
              </div>
            </div>
          ))}
        </div>

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-12 sm:py-20 text-center animate-fade-in">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted flex items-center justify-center mb-4 sm:mb-6">
              <Users className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground/50" />
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-foreground mb-2">
              Loading Registered Teams...
            </h2>
            <div className="flex justify-center ">
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && allTeams.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
            <Users
              size={70}
              className="mx-auto text-gray-300 mb-4"
            />
            <h2 className="text-2xl font-semibold text-gray-700">
              No Teams Found
            </h2>
            <p className="text-gray-500 mt-2">
              Register a team to see it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};


export default TeamList;