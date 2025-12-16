package campusswap.service.impl;

import campusswap.domain.Message;
import campusswap.domain.User;
import campusswap.repository.MessageRepo;
import campusswap.repository.ProductsRepo;
import campusswap.repository.UserRepo;
import campusswap.service.IMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageService implements IMessageService {

    @Autowired
    private MessageRepo messageRepo;
    @Autowired
    private UserRepo userRepo;
    @Autowired
    private ProductsRepo productsRepo;

    @Override
    public Message sendMessage(Long productId, Long senderId, Long receiverId, String content){

        var product = productsRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        var receiver = userRepo.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        var sender = userRepo.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        Message message = new Message.Builder()
                .withSender(sender)
                .withReceiver(receiver)
                .withProduct(product)
                .withContent(content)
                .withSentAt(LocalDateTime.now())
                .build();

        return messageRepo.save(message);
    }

    @Override
    public List<Message> getInbox(Long userId) {
        var user = userRepo.findById(userId).orElse(null);
        return messageRepo.findByReceiver(user);
    }

    @Override
    public List<Message> getSentMessages(Long userId) {
        var user = userRepo.findById(userId).orElse(null);
        return messageRepo.findBySender(user);
    }
}
