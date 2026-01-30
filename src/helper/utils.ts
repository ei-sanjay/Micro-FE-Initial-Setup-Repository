import moment from 'moment';

const convertToDate = (timestamp: number): string => {
  return moment(timestamp).format('MMM DD, YYYY');
};

export { convertToDate };
