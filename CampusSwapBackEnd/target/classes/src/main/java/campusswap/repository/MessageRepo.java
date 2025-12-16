package campusswap.repository;

import campusswap.domain.Message;
import campusswap.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepo extends JpaRepository<Message, Long> {

    List<Message> findByReceiver(User receiver);
    List<Message> findBySender(User sender);
}
