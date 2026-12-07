import { test, expect } from '../../fixtures/common-fixtures';
import apiPathData from '../../data/api-path-data.json';
import restfulBookerData from '../../data/restful-booker-api-module-data.json';

test(
  '[Restful-Booker > Booking] Verify that the user can fetch all booking IDs using GET /booking',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBookings',
    },
  },
  async ({ request }) => {
    const response = await request.get(apiPathData.booking_path);
    expect(response.status()).toBe(200);
    const bookingIds = await response.json();

    expect(Array.isArray(bookingIds)).toBe(true);
    expect(bookingIds.length).toBeGreaterThan(0);
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can fetch a specific booking using GET /booking/{id}',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBooking',
    },
  },
  async ({ request }) => {
    const bookingId = 2; // Replace with a valid booking ID
    const response = await request.get(
      `${apiPathData.booking_path}/${bookingId}`,
    );
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    const bookingDetails = await response.json();
    expect(bookingDetails).not.toBeNull();
    expect(bookingDetails).toHaveProperty('firstname');
    console.log(response.statusText())
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can create a new booking using POST /booking',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-CreateBooking',
    },
  },
  async ({ request }) => {
    const response = await request.post(apiPathData.booking_path, {
      data: restfulBookerData.create_booking,
    });
const createdBooking = await response.json();
expect(response.status()).toBe(200);
expect(createdBooking).toHaveProperty('bookingid');
expect(createdBooking.booking).toMatchObject(restfulBookerData.create_booking);
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can update an existing booking using PUT /booking/{id}',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-UpdateBooking',
    }, 
  },
  async ({ request }) => {
    const response = await request.put(apiPathData.booking_path + '/' + restfulBookerData.booking_id, {
      data: restfulBookerData.update_booking,
    });
    expect(response.status()).toBe(200);
    const updatedBooking = await response.json();
    expect(updatedBooking).toMatchObject(restfulBookerData.update_booking);
  }
)

test('[Restful-Booker > Booking] Verify that user is able to partially update an existing booking using PATCH /booking/{id}', {
  tag: ['@API', '@UAT'],
  annotation: {
    type: 'Test Case Link',
    description:
      'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-PartialUpdateBooking',
  },
}, async ({ request }) => {
  const response = await request.patch(apiPathData.booking_path + '/' + restfulBookerData.booking_id, {
    data: restfulBookerData.partial_update_booking,
  });
  expect(response.status()).toBe(200);
  const updatedBooking = await response.json();
 expect(updatedBooking).toHaveProperty('firstname', restfulBookerData.partial_update_booking.firstname);
  expect(updatedBooking).toMatchObject(restfulBookerData.partial_update_booking);
});

test(
  '[Restful-Booker > Booking] Verify that the user can delete an existing booking using DELETE /booking/{id}',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description: 'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-DeleteBooking'
    }
  },
  async ({ request }) => {
    const response = await request.delete(apiPathData.booking_path + '/' + restfulBookerData.booking_id);
    expect(response.status()).toBe(201);
    expect(response.statusText()).toBe('Created');
    const getBookingResp = await request.get(apiPathData.booking_path + '/' + restfulBookerData.booking_id)

    expect(getBookingResp.status()).toBe(404);
    expect(getBookingResp.statusText()).toBe('Not Found');

  }

  
);    