package staycay.dto;

import java.time.LocalDateTime;
import java.time.LocalTime;

import staycay.models.enums.ReservationStatus;

public record ConversationResponse(
                                   Long reservationId,
                                   Long otherUserId,
                                   String otherUsername,
                                   String listingTitle,
                                   String lastMessage,
                                   LocalDateTime lastMessageAt,
                                   ReservationStatus reservationStatus,
                                   LocalTime checkInTime,
                                   LocalTime checkOutTime
) {
}