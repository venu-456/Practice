// Online Java Compiler
// Use this editor to write, compile and run your Java code online
import java.util.Arrays;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

class Practice {
    public static void main(String[] args) {
        String input = "Hello World";

        Map<String, Long> charToCount =
                Arrays.stream(input.split(""))
                        .filter(s -> !s.isBlank())
                        .collect(Collectors
                                .groupingBy(Function.identity(),
                                        Collectors.counting()));
        charToCount.forEach((character, charCount)->System.out.println("Char:"+ character+"   "+ "Count:" + charCount));
    }
}