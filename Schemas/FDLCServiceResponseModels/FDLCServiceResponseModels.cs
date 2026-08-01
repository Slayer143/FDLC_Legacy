 using System.Runtime.Serialization;

namespace Terrasoft.Configuration.FDLC.Models.Answers
 {
    public class BooleanTextResponse
    {
        [DataMember(Name = "IsSuccess")]
        public bool IsSuccess { get; set; }

        [DataMember(Name = "Response")]
        public string Response { get; set; }

        public BooleanTextResponse(bool isSuccess, string response)
        {
            IsSuccess = isSuccess;
            Response = response;
        }

        public BooleanTextResponse() { }
    }
}