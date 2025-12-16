package campusswap.service;

import campusswap.domain.Message;
import java.util.List;

public interface IMessageService {

    Message sendMessage(Long productId, Long senderId, Long receiverId, String content);

    List<Message> getInbox(Long userId);

    List<Message> getSentMessages(Long userId);
}
