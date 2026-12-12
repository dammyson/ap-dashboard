import { Card } from '@/components/card';
import { Flight } from '@/components/svg/customer/Customer';
import { ICustomer } from '@/types/types';
import clsx from 'clsx';
import dayjs from 'dayjs';

export interface UsageProp {
  customer: ICustomer | null;
}

export const FlightInfo = ({ customer }: UsageProp) => {
  const UserFlightDetails = [
    {
      title: 'Date of registration',
      dateOfRegisteration: customer?.flight_analytics?.registration_date
        ? dayjs(customer.flight_analytics.registration_date).format('YYYY-MM-DD')
        : '---',
    },
    { title: 'Travel preferences', preference: 'Window Seat' },
    {
      title: 'Last flight',
      lastFlight: {
        depatureTime: customer?.flight_analytics?.last_flight_date
          ? dayjs(customer.flight_analytics.last_flight_date).format('YYYY-MM-DD')
          : null,
        originCity: null,
        origin: null,
        destinationCity: null,
        destination: null,
      },
    },
    {
      title: 'Upcoming flight',
      upcomingFlight: {
        depatureTime: customer?.flight_analytics?.next_flight_date
          ? dayjs(customer.flight_analytics.next_flight_date).format('YYYY-MM-DD')
          : null,
        originCity: null,
        origin: null,
        destinationCity: null,
        destination: null,
      },
    },
  ];

  return (
    <Card>
      <div className='grid grid-cols-1 768:grid-cols-2 1024:flex 1024:items-start justify-items-center 1024:justify-between gap-3'>
        {UserFlightDetails.map((user, i) => {
          const isLastFlight = user.title === 'Last flight';
          const flightData = isLastFlight
            ? user.lastFlight
            : user.upcomingFlight;
          const hasDate = !!flightData?.depatureTime;
          return (
            <div key={i}>
              <div className='text-center 1024:text-start'>
                <p className='text-light-grey-700 text-[16px] 768:text-xl 1240:text-lg 1400:text-x font-medium'>
                  {user.title}
                </p>
                <p className='text-light-primary-black font-bold text-xl 768:text-2xl 880:text-[26px] 1240:text-[28px] 1400:text-[30px]'>
                  {user.title === 'Date of registration'
                    ? user.dateOfRegisteration
                    : user.title === 'Travel preferences'
                      ? user.preference
                      : hasDate
                        ? flightData?.depatureTime
                        : '---'}
                </p>
              </div>
              {user.title.includes('flight') && (
                <div
                  className={clsx(
                    isLastFlight
                      ? 'text-light-blue-main'
                      : 'text-light-secondary-orange',
                    ' flex gap-1 360:gap-3 mt-4',
                  )}
                >
                  <div>
                    <p className='font-medium text-xl 360:text-2xl 480:text-[26px] 1240:text-[26px] 1400:text-[30px] '>
                      {hasDate ? flightData?.originCity : '---'}
                    </p>
                    <p className='text-[10px] 360:text-sm 480:text-[16px]'>
                      {hasDate ? flightData?.origin : '---'}
                    </p>
                  </div>
                  <div className='pt-[10px]'>
                    <Flight
                      color={isLastFlight ? '#23539F' : '#F09436'}
                      className='max-w-[130px] w-full'
                    />
                  </div>
                  <div>
                    <p className='font-medium text-xl 360:text-2xl 480:text-[26px] 1240:text-[26px] 1400:text-[30px] '>
                      {hasDate ? flightData?.destinationCity : '---'}
                    </p>
                    <p className='text-[10px] 360:text-sm 480:text-[16px]'>
                      {hasDate ? flightData?.destination : '---'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};
