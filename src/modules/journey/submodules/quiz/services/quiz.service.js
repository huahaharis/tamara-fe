import apiClient from "../../../../shared/api/api.client";

export class QuizService {
  get = {
    async quizDetail({ queryKey }) {
      const params = queryKey[1];
      try {
        return apiClient.instance.get(
          `/master-event-task/task-user/${params.quizId}/quiz_questions`
        );
      } catch (error) {
        throw error;
      }
    },
  };

  post = {
    async quizAnswers(answers, taskId, eventId) {
      try {
        return apiClient.instance.post(
          `/event-participant-task/${taskId}/event/${eventId}`,
          { answers }
        );
      } catch (error) {
        throw error;
      }
    },
  };
}
