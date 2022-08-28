import moment from 'moment';
import { daysOFweek } from './constants/enums';

export const formatOpeningHours = (dataString: string): any => {
  const openingHours = [];
  dataString.split('/').map(r => {
    const period = r.trim();
    const index = period.search(/[0-9]/);
    const day = period.substring(0, index).trim();
    const time = period.substring(index).replace(/\s/g, '').split('-');
    if (day.match(/,/)) {
      day
        .replace(/\s/g, '')
        .split(',')
        .map(k => {
          const key = k.trim();

          if (key.match(/-/)) {
            rangeFormat(key.split('-')).map(innerKey => {
              openingHours[innerKey] = time;
            });
          } else {
            openingHours[daysOFweek[key]] = time;
          }
        });
    } else if (day.match(/-/)) {
      const keyRange = day.replace(/\s/g, '').split('-');
      rangeFormat(keyRange).map(innerKey => {
        openingHours[innerKey] = time;
      });
    } else {
      openingHours[daysOFweek[day]] = time;
    }
  });
  return openingHours;
};
export const formatTime = (time: string): string => {
  //IF TODO: timezone convert
  return moment(time, ['h:mm A']).format('HH:mm');
};

const rangeFormat = (t: string[]) => {
  const setOfDays = [];
  const range = [daysOFweek[t[0]], daysOFweek[t[1]]];

  for (let i = range[0]; i <= range[1]; i++) {
    setOfDays.push(i);
  }
  return setOfDays;
};

export const removeNullOrUndefinedValues = (options: Record<string, any>): any => {
  Object.keys(options).forEach(key => {
    if (options[key] === null || options[key] === undefined) {
      delete options[key];
    }
  });
  return options;
};
