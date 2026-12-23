
package com.roombunk.services;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import com.roombunk.dto.ConversationResponse;
import com.roombunk.models.Message;
import com.roombunk.models.User;
import com.roombunk.repositories.MessageRepository;
import com.roombunk.repositories.ReservationRepository;


@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final ReservationRepository reservationRepository;


    public List<ConversationResponse> getConversations(Long userId) {
        List<Message> messages = messageRepository.findAllConversationsForUser(userId);

        Map<Long, Message> latestMessages = new LinkedHashMap<>();

        for (Message message : messages) {
            latestMessages.putIfAbsent(
                    message.getReservation().getId(), message
            );
        }

        return reservationRepository.findConversationsForUser(userId).stream().map(reservation -> {
            Message latestMessage = latestMessages.get(reservation.getId());

            User otherUser;

            if (reservation.getUser().getId().equals(userId)) {
                otherUser = reservation.getHost();
            } else {
                otherUser = reservation.getUser();
            }

            return new ConversationResponse(
                    reservation.getId(), otherUser.getId(), otherUser.getUsername(), reservation.getListing().getTitle(), latestMessage == null ? null : latestMessage.getContent(), latestMessage == null ? null : latestMessage.getCreatedAt(), reservation.getStatus(), reservation.getListing().getCheckInTime(), reservation.getListing().getCheckOutTime()
            );
        }).toList();
    }

}
