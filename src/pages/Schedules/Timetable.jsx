import React from 'react';
import { Clock, Sun } from 'lucide-react';

const isMorning = (time) => parseInt(time, 10) < 12;
const hasTime = (classInfo) => !Number.isNaN(parseInt(classInfo.time, 10));

const ClassEntry = ({ classInfo, morning }) => (
  <div className={`border-l-2 pl-4 ${morning ? 'border-orange-400' : 'border-nfk-red'}`}>
    {hasTime(classInfo) && (
      <span className={`block font-bebas text-lg mb-1 ${morning ? 'text-orange-400' : 'text-nfk-red'}`}>
        {classInfo.time}
      </span>
    )}
    <h4 className="text-white font-semibold mb-1">
      {classInfo.class.split('\n').map((line, lineIndex) => (
        <span key={lineIndex} className="block">{line}</span>
      ))}
    </h4>
  </div>
);

const Timetable = ({ schedule, isSingleDay }) => {
  return (
    <section className="py-8 sm:py-20 px-4 bg-nfk-black">
      <div className="max-w-7xl mx-auto">

        <div className={`grid gap-6 ${
          isSingleDay 
            ? 'grid-cols-1 max-w-md mx-auto' 
            : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}>
          {schedule && Object.entries(schedule).map(([day, classes], index) => {
            const morningClasses = classes.filter((c) => hasTime(c) && isMorning(c.time));
            const otherClasses = classes.filter((c) => !(hasTime(c) && isMorning(c.time)));
            const showDivider = morningClasses.length > 0 && otherClasses.length > 0;
            const showClock = classes.some(hasTime);

            return (
              <div
                key={day}
                className="bg-nfk-gray border border-gray-700 hover:border-nfk-red transition-colors duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-nfk-red p-4 flex items-center justify-center gap-2">
                  {showClock && (
                    <Clock
                      className={`w-5 h-5 shrink-0 ${
                        morningClasses.length > 0 && otherClasses.length === 0 ? 'text-orange-200' : 'text-white'
                      }`}
                    />
                  )}
                  <h3 className="font-bebas text-xl text-center text-white">
                    {day.toUpperCase()}
                  </h3>
                </div>

                <div className="p-4">
                  {classes.length > 0 ? (
                    <div>
                      <div className="space-y-4">
                        {morningClasses.map((classInfo, i) => (
                          <ClassEntry key={`m${i}`} classInfo={classInfo} morning />
                        ))}
                      </div>

                      {showDivider && (
                        <div className="relative my-4 -mx-4 h-5 flex items-center justify-center">
                          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gray-700" />
                          <Sun className="relative w-5 h-5 text-orange-400 bg-nfk-gray px-0.5" />
                        </div>
                      )}

                      <div className="space-y-4">
                        {otherClasses.map((classInfo, i) => (
                          <ClassEntry key={`a${i}`} classInfo={classInfo} morning={false} />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center font-bold justify-center py-8">
                      <p className="bold text-m">
                        Não há aulas desta modalidade {day === 'Sábado' || day === 'Domingo' ? 'no' : 'na'} {day}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timetable;
