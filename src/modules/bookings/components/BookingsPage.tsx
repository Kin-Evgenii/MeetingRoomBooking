import { useEffect, useState } from "react";
import type { Booking } from "../model/booking.types";
import { Alert, Button, Card, Col, DatePicker, Empty, Form, Row, Spin, Tag, Typography } from "antd";
import { getBookings } from "../api/bookingApi";

type BookingState =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'ready'; bookings: Booking[]}

type Slot = { start: string; end: string };
type SlotWithStatus = Slot & { isBooked: boolean };

const SLOTS: Slot[] = [];
const WORK_START = 9 * 60;
const WORK_END = 18 * 60;
const SLOT_STEP = 30;

function formatTime(minutes: number) {
    const hours = Math.floor(minutes / 60);
    const ofMinutes = minutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(ofMinutes).padStart(2, "0")}`;
}

for (let start = WORK_START; start < WORK_END; start += SLOT_STEP) {
    SLOTS.push({
        start: formatTime(start),
        end: formatTime(start + SLOT_STEP),
    })
}

function getSlotsWithStatus(bookings: Booking[]): SlotWithStatus[] {
    return SLOTS.map((slot) => ({
        ...slot,
        isBooked: bookings.some(
            (booking) => booking.start < slot.end && slot.start < booking.end,
        ),
    }));
}

export function BookingsPage() {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [bookingState, setBookingState] = useState<BookingState>({status: 'idle'});
    const [retryCount, setRetryCount ] = useState(0);

    useEffect(() => {
        if (!selectedDate) {
            setBookingState({status: 'idle'});
            return;
        }

        let isRequest = true;
        setBookingState({status: 'loading'});

        getBookings(selectedDate)
            .then(bookings => {
            if (isRequest) {
                setBookingState({status: 'ready', bookings});
            }
            })
            .catch(error => {
                if (isRequest) {
                    setBookingState({status: 'error'});
                }
            });
            return () => {
                isRequest = false;
            };
    }, [selectedDate, retryCount]);


    return (
    <main  style={{ maxWidth: 960, margin: '32px auto', padding: '0 16px' }}>
      <Typography.Title>
          Бронирование переговорной
      </Typography.Title>

      <Form layout="vertical">
          <Form.Item label="Дата">
              <DatePicker
                  format="DD.MM.YYYY"
                  placeholder="Выберите дату"
                  onChange={(date) => {
                      setSelectedDate(date?.format("YYYY-MM-DD") ?? null)
                  }}
              >
              </DatePicker>
          </Form.Item>
      </Form>

        {bookingState.status === 'loading' && <Spin />}

        {bookingState.status === 'error' && (
            <Alert
                type="error"
                message="Не удалось загрузить бронирования"
                action={
                    <Button onClick={() => setRetryCount((number) => number + 1)}>
                        Повторить
                    </Button>
                }
            />
        )}

        {bookingState.status === 'ready' && (
            <>
                {bookingState.bookings.length === 0 && (
                    <Empty description="На эту дату бронирований нет" />
                )}

                <Row gutter={[8, 8]}>
                    {getSlotsWithStatus(bookingState.bookings).map((slot) => (
                        <Col key={slot.start} xs={12} sm={8} md={6} lg={4}>
                            <Card size="small">
                                <Typography.Text strong>
                                    {slot.start}–{slot.end}
                                </Typography.Text>
                                <br />
                                <Tag color={slot.isBooked ? 'red' : 'green'}>
                                    {slot.isBooked ? 'Занято' : 'Свободно'}
                                </Tag>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </>
        )}
    </main>
  );
}

