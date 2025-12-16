package campusswap.controller;

import campusswap.domain.Message;
import campusswap.dto.MessageRequest;
import campusswap.repository.UserRepo;
import campusswap.service.IMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RestController
@RequestMapping("/messages")
public class MessageController {

    private final IMessageService messageService;
    private final UserRepo userRepo;

    @Autowired
    public MessageController(IMessageService messageService, UserRepo userRepo) {
        this.messageService = messageService;
        this.userRepo = userRepo;
    }

    // SEND MESSAGE
    @PostMapping("/send")
    public Message sendMessage(@RequestBody MessageRequest request) {
        return messageService.sendMessage(
                request.getProductId(),
                request.getSenderId(),
                request.getReceiverId(),
                request.getContent()
        );
    }

    // GET INBOX
    @GetMapping("/inbox/{userId}")
    public List<Message> getInbox(@PathVariable Long userId) {
        return messageService.getInbox(userId);
    }

    // GET SENT MESSAGES
    @GetMapping("/sent/{userId}")
    public List<Message> getSent(@PathVariable Long userId) {
        return messageService.getSentMessages(userId);
    }
}
