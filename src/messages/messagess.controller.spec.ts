import { Test, TestingModule } from '@nestjs/testing';
import { MessagessController } from './messagess.controller';

describe('MessagessController', () => {
  let controller: MessagessController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessagessController],
    }).compile();

    controller = module.get<MessagessController>(MessagessController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
